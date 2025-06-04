import json
from channels.generic.websocket import AsyncWebsocketConsumer
# from .models import SensorData
from django.utils.timezone import now

class SensorConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()
        print("WebSocket 연결됨")

    async def disconnect(self, close_code):
        print("WebSocket 연결 해제됨")

    # async def receive(self, text_data):
    #     try:
    #         data = json.loads(text_data)

    #         # 센서 데이터 파싱
    #         sensor = SensorData(
    #             lat=data.get('lat'),
    #             lng=data.get('lng'),
    #             alt=data.get('alt'),

    #             accel_x=data['accel'][0],
    #             accel_y=data['accel'][1],
    #             accel_z=data['accel'][2],

    #             gyro_x=data['gyro'][0],
    #             gyro_y=data['gyro'][1],
    #             gyro_z=data['gyro'][2],

    #             temperature=data.get('temperature'),
    #             accelMag=data.get('accelMag'),
    #             gyroMag=data.get('gyroMag'),
    #             filteredY=data.get('filteredY'),

    #             bpm=data.get('bpm', 0),
    #             numSatellites=data.get('numSatellites', 0),
    #             stepCount=data.get('stepCount', 0),
    #             fallDetected=data.get('fallDetected', False),

    #             RHR=data.get('RHR', 0.0),
    #             MAWT=data.get('MAWT', 0.0),
    #             OI=data.get('OI', 0.0),

    #             timestamp=now()  # 현재 서버 수신 시각
    #         )
    #         sensor.save()

    #         await self.send(text_data=json.dumps({"status": "success"}))

    #     except Exception as e:
    #         print("오류 발생:", str(e))
    #         await self.send(text_data=json.dumps({"status": "error", "message": str(e)}))
    
    async def receive(self, text_data):
            try:
                data = json.loads(text_data)
                print("📥 수신한 센서 데이터:", data)


            except Exception as e:
                print("⚠️ 오류 발생:", str(e))
                await self.send(text_data=json.dumps({
                    "status": "error",
                    "message": str(e)
                }))
