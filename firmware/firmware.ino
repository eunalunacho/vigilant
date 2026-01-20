#include <Wire.h>
#include <TinyGPS++.h>
#include <HardwareSerial.h>
#include <Adafruit_GFX.h>
#include <Adafruit_ILI9341.h>
#include <WebSocketsClient.h>
#include <WiFi.h>
#include <ArduinoJson.h>
#include "decision_tree.h"
#include "secrets.h"

const char* ssid = WIFI_SSID;
const char* password = WIFI_PASSWORD;
const char* server_ip = SERVER_IP;
const char* server_path = "/ws/sensor/";

WebSocketsClient webSocket;
HardwareSerial GNSSSerial(2);
TinyGPSPlus gps;

float gyroOffset[3] = {0};
unsigned long startTime, lastSensorUpdate, lastDisplayUpdate, lastSend;
int beatCount = 0, bufferIndex = 0;
float yBuffer[5];

struct SensorData {
  float lat, lng, alt, accel[3], gyro[3], temperature, accelMag, gyroMag, filteredY;
  int bpm = 0, numSatellites = 0, stepCount = 0;
  bool fallDetected = false;
  // 작업 강도 관련 변수 추가
  float RHR = 0.0;
  float MAWT = 0.0;
  float OI = 0.0;
} sensor;

struct SystemState {
  bool calibrationDone = false, prevLow = false;
  unsigned long fallDetectedTime = 0, lastStepTime = 0;
} state;

float applyFilter(float y) {
  yBuffer[bufferIndex] = y;
  bufferIndex = (bufferIndex + 1) % 5;
  float sum = 0; for(int i=0; i<5; i++) sum += yBuffer[i];
  return sum / 5;
}

bool initializeMPU6050() {
  Wire.beginTransmission(0x68);
  Wire.write(0x6B); Wire.write(0x00);
  return Wire.endTransmission() == 0;
}

void calibrateMPU6050() {
  float accelYSum = 0, gyroSum[3] = {0};
  for(int i=0; i<200; i++) {
    readGyroData();
    accelYSum += sensor.accel[1];
    for(int j=0;j<3;j++) gyroSum[j] += sensor.gyro[j];
    delay(10);
  }
  for(int j=0;j<3;j++) gyroOffset[j] = gyroSum[j]/200;
}

#define LMS_MU 0.01f      // 학습률(0.001~0.05 사이에서 실험적으로 조정)
#define LMS_TAP 8         // 필터 계수 개수(4~16 권장)
float lms_w[LMS_TAP] = {0}; // LMS 계수
float lms_x[LMS_TAP] = {0}; // 입력 버퍼

// PPG 신호에 LMS 필터 적용
int lmsFilter(int input) {
  // 입력 버퍼 업데이트
  for(int i=LMS_TAP-1; i>0; i--) lms_x[i] = lms_x[i-1];
  lms_x[0] = input;

  // LMS 출력 계산
  float y = 0;
  for(int i=0; i<LMS_TAP; i++) y += lms_w[i] * lms_x[i];

  // 오차 계산 (자기 신호 예측 기반)
  float e = input - y;

  // 계수 업데이트
  for(int i=0; i<LMS_TAP; i++) lms_w[i] += LMS_MU * e * lms_x[i];

  return (int)y;
}

// 수정된 readPulseData()
void readPulseData() {
  static unsigned long lastBeat = 0;
  static bool pulseDetected = false;
  int rawSignal = analogRead(7);
  int filteredSignal = lmsFilter(rawSignal);

  if (filteredSignal > 1990 && !pulseDetected && !sensor.fallDetected) {
    unsigned long now = millis();
    if (now - lastBeat > 300) {
      lastBeat = now; pulseDetected = true; beatCount++;
      if (now - startTime >= 10000) {
        sensor.bpm = beatCount * 6;
        beatCount = 0; startTime = now;
      }
    }
  }
  if (filteredSignal < 1000) pulseDetected = false;
}

#define STEP_BUF_SIZE 7
float stepBuf[STEP_BUF_SIZE];
int stepBufIdx = 0;
unsigned long lastStepTime = 0;

void detectSteps() {
  // 1. 3축 가속도 크기 계산
  float mag = sqrt(sensor.accel[0]*sensor.accel[0] + sensor.accel[1]*sensor.accel[1] + sensor.accel[2]*sensor.accel[2]);
  // 2. 이동평균 필터
  stepBuf[stepBufIdx] = mag;
  stepBufIdx = (stepBufIdx + 1) % STEP_BUF_SIZE;
  float avg = 0;
  for(int i=0; i<STEP_BUF_SIZE; i++) avg += stepBuf[i];
  avg /= STEP_BUF_SIZE;
  // 3. 동적 임계값 (예: 최근 7개 중 최대값의 70%)
  float maxVal = stepBuf[0];
  for(int i=1; i<STEP_BUF_SIZE; i++) if(stepBuf[i] > maxVal) maxVal = stepBuf[i];
  float threshold = maxVal * 0.7;
  // 4. 피크 검출 및 디바운스
  static bool above = false;
  unsigned long now = millis();
  if(!above && avg > threshold && (now - lastStepTime > 300)) {
    sensor.stepCount++;
    lastStepTime = now;
    above = true;
  }
  if(avg < threshold * 0.8) above = false; // 히스테리시스
}

// --- 추가: 6초 윈도우 버퍼 및 통계 함수 ---
#define SAMPLE_INTERVAL_MS 10
#define WINDOW_SEC 6
#define WINDOW_SIZE (WINDOW_SEC * 1000 / SAMPLE_INTERVAL_MS) // 600
float accMagBuf[WINDOW_SIZE], gyroMagBuf[WINDOW_SIZE], linMagBuf[WINDOW_SIZE];
int bufIdx = 0;
unsigned long windowStart = 0;
bool windowActive = false;

// 통계 함수
float calcMax(float* arr, int start, int end) {
  float m = arr[start];
  for(int i = start + 1; i < end; i++) if(arr[i] > m) m = arr[i];
  return m;
}
float calcMean(float* arr, int start, int end) {
  float s = 0; for(int i = start; i < end; i++) s += arr[i];
  return s / (end - start);
}
float calcSkewness(float* arr, int start, int end) {
  int n = end - start;
  float m = calcMean(arr, start, end), s = 0, s3 = 0;
  for(int i = start; i < end; i++) s += (arr[i] - m) * (arr[i] - m);
  float std = sqrt(s / n);
  if(std == 0) return 0;
  for(int i = start; i < end; i++) s3 += pow((arr[i] - m) / std, 3);
  return s3 / n;
}
float calcKurtosis(float* arr, int start, int end) {
  int n = end - start;
  float m = calcMean(arr, start, end), s = 0, s4 = 0;
  for(int i = start; i < end; i++) s += (arr[i] - m) * (arr[i] - m);
  float std = sqrt(s / n);
  if(std == 0) return -3;
  for(int i = start; i < end; i++) s4 += pow((arr[i] - m) / std, 4);
  return s4 / n - 3;
}

// --- readGyroData()에서 버퍼에 저장 ---
void bufferGyroAccData() {
  if(!windowActive) {
    windowStart = millis();
    bufIdx = 0;
    windowActive = true;
  }
  if(bufIdx < WINDOW_SIZE) {
    accMagBuf[bufIdx] = sensor.accelMag;
    gyroMagBuf[bufIdx] = sensor.gyroMag;
    linMagBuf[bufIdx] = sqrt(sensor.accel[0]*sensor.accel[0] + sensor.accel[1]*sensor.accel[1]);
    bufIdx++;
  }
  // 6초 윈도우가 끝나면 통계 계산 및 decision tree 적용
  if(bufIdx == WINDOW_SIZE) {
    int s4 = 300, e4 = 400;
    int s6 = 500, e6 = 600;
    float acc_max = calcMax(accMagBuf, s4, e4);
    float lin_max = calcMax(linMagBuf, s4, e4);
    float acc_kurtosis = calcKurtosis(accMagBuf, 0, WINDOW_SIZE);
    float acc_skewness = calcSkewness(accMagBuf, 0, WINDOW_SIZE);
    float gyro_kurtosis = calcKurtosis(gyroMagBuf, 0, WINDOW_SIZE);
    float gyro_skewness = calcSkewness(gyroMagBuf, 0, WINDOW_SIZE);
    float post_lin_max = calcMax(linMagBuf, s6, e6);
    float post_gyro_max = calcMax(gyroMagBuf, s6, e6);

    // decision_tree.h의 함수 호출 (순서 주의!)
    int label = decision_tree(
      post_lin_max, acc_skewness, acc_max, gyro_skewness, gyro_kurtosis, acc_kurtosis, post_gyro_max
    );
    sensor.fallDetected = (label == 1);

    Serial.printf("[6s] acc_max:%.2f, acc_kurtosis:%.2f, acc_skewness:%.2f, gyro_kurtosis:%.2f, gyro_skewness:%.2f, lin_max:%.2f, post_lin_max:%.2f, post_gyro_max:%.2f, label:%d, fallDetected:%s\n",
      acc_max, acc_kurtosis, acc_skewness, gyro_kurtosis, gyro_skewness, lin_max, post_lin_max, post_gyro_max, label, sensor.fallDetected ? "Y" : "N");

    windowActive = false; // 다음 윈도우 시작
  }
}

// --- readGyroData() 마지막에 호출 ---
void readGyroData() {
  Wire.beginTransmission(0x68); Wire.write(0x3B); Wire.endTransmission(false);
  Wire.requestFrom(0x68, 14);
  int16_t ax=Wire.read()<<8|Wire.read(), ay=Wire.read()<<8|Wire.read(), az=Wire.read()<<8|Wire.read();
  int16_t temp=Wire.read()<<8|Wire.read(), gx=Wire.read()<<8|Wire.read(), gy=Wire.read()<<8|Wire.read(), gz=Wire.read()<<8|Wire.read();
  sensor.accel[0]=ax/16384.0f; sensor.accel[1]=ay/16384.0f; sensor.accel[2]=az/16384.0f;
  sensor.gyro[0]=gx/131.07f-gyroOffset[0]; sensor.gyro[1]=gy/131.07f-gyroOffset[1]; sensor.gyro[2]=gz/131.07f-gyroOffset[2];
  sensor.temperature=temp/340.0f+36.53f;
  sensor.accelMag=sqrt(sq(sensor.accel[0])+sq(sensor.accel[1])+sq(sensor.accel[2]));
  sensor.gyroMag=sqrt(sq(sensor.gyro[0])+sq(sensor.gyro[1])+sq(sensor.gyro[2]));
  detectSteps();
  bufferGyroAccData(); // 추가
}

void readGNSS() {
  sensor.lat = gps.location.lat();
  sensor.lng = gps.location.lng();
  sensor.alt = gps.altitude.meters();
  sensor.numSatellites = gps.satellites.value();
}

void displayData() {
  Serial.println("========== Sensor Data ==========");
  Serial.printf("BPM        : %3d   Steps: %4d   Fall: %s\n", sensor.bpm, sensor.stepCount, sensor.fallDetected ? "Y" : "N");
  Serial.printf("Lat/Lng    : %.6f / %.6f\n", sensor.lat, sensor.lng);
  Serial.printf("Altitude   : %.2f m   Satellites: %d\n", sensor.alt, sensor.numSatellites);
  Serial.printf("Accel [g]  : X:%6.3f  Y:%6.3f  Z:%6.3f\n", sensor.accel[0], sensor.accel[1], sensor.accel[2]);
  Serial.printf("Gyro [d/s] : X:%6.2f  Y:%6.2f  Z:%6.2f\n", sensor.gyro[0], sensor.gyro[1], sensor.gyro[2]);
  Serial.printf("Temp [C]   : %6.2f\n", sensor.temperature);
  Serial.printf("RHR [%%]    : %6.2f   MAWT [s]: %6.2f   OI: %6.3f\n", sensor.RHR, sensor.MAWT, sensor.OI);
  Serial.println("==================================\n");
}

void sendSensorData() {
  StaticJsonDocument<256> doc;
  doc["lat"]=sensor.lat; doc["lng"]=sensor.lng; doc["alt"]=sensor.alt;
  doc["bpm"]=sensor.bpm; doc["steps"]=sensor.stepCount; doc["fall"]=sensor.fallDetected;
  String jsonStr; serializeJson(doc, jsonStr);
  if(webSocket.isConnected()) webSocket.sendTXT(jsonStr);
}

void webSocketEvent(WStype_t type, uint8_t *payload, size_t length) {
  if(type==WStype_CONNECTED) Serial.println("서버 연결 성공");
  else if(type==WStype_TEXT) Serial.printf("수신: %s\n", payload);
  else if(type==WStype_DISCONNECTED) Serial.println("연결 해제");
}

void setup() {
  Serial.begin(115200); Wire.begin(45,46);
  if(!initializeMPU6050()) { Serial.println("MPU6050 실패"); while(1);}
  calibrateMPU6050(); state.calibrationDone=true;
  startTime = millis();
  WiFi.begin(ssid, password);
  webSocket.begin(server_ip, 8000, server_path);
  webSocket.onEvent(webSocketEvent);
  webSocket.setReconnectInterval(5000);
}

// --- 작업 강도 평가용 변수 ---
int minHR = 999, maxHR = 0; // 1시간 기준 최소/최대 심박수
unsigned long hrWindowStart = 0; // 1시간 윈도우 시작 시각(ms)
unsigned long workStartTime = 0, workAccumTime = 0;
float OI = 0.0; // 작업 강도 지수

// updateWorkIntensity 함수 내에서 sensor.RHR, sensor.MAWT, sensor.OI에 값 저장
void updateWorkIntensity() {
  unsigned long now = millis();
  if(hrWindowStart == 0) hrWindowStart = now;
  if(now - hrWindowStart >= 3600000UL) {
    minHR = 999;
    maxHR = 0;
    hrWindowStart = now;
  }
  if(sensor.bpm > 0) {
    if(sensor.bpm < minHR) minHR = sensor.bpm;
    if(sensor.bpm > maxHR) maxHR = sensor.bpm;
  }
  float RHR = 0;
  if(maxHR > minHR && sensor.bpm > 0)
    RHR = ((float)(sensor.bpm - minHR) / (maxHR - minHR)) * 100.0;
  float MAWT = 0;
  if(RHR > 0)
    MAWT = 26.12 * exp(-4.81 * RHR / 100.0);
  static unsigned long lastUpdate = 0;
  if(workStartTime == 0) workStartTime = now;
  if(now - lastUpdate >= 1000) {
    workAccumTime += 1;
    lastUpdate = now;
    if(MAWT > 0)
      OI += (1.0 / MAWT);
  }
  // SensorData에 값 저장
  sensor.RHR = RHR;
  sensor.MAWT = MAWT;
  sensor.OI = OI;
  // 필요시 출력
  // Serial.printf("HR:%d min:%d max:%d RHR:%.1f MAWT:%.1fs OI:%.3f\n", sensor.bpm, minHR, maxHR, RHR, MAWT, OI);
}

void loop() {
  webSocket.loop();
  unsigned long now = millis();
  if(now-lastSensorUpdate>=10) { lastSensorUpdate=now; readGyroData(); readPulseData(); }
  if(GNSSSerial.available()) gps.encode(GNSSSerial.read());
  if(now-lastDisplayUpdate>=10000) { lastDisplayUpdate=now; displayData(); } // 1초마다 출력
  if(now-lastSend>5000) { sendSensorData(); lastSend=now; }
  updateWorkIntensity();
}
