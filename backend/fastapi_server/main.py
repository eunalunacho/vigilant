from fastapi import FastAPI, WebSocket
from accidents.producer import KAFKA_TOPIC, producer

app = FastAPI()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    
    try:
        while True:
            data = await websocket.receive_json()
            print(f"Received from ESP32: {data}")
            
            required_keys = {"sensor_id", "sensor_type", "value", "timestamp"} # 수정 예정정
            if not required_keys.issubset(data):
                print(f"잘못된 데이터 형식: {data}")
                continue
            
            try:
                sensor_id = data.get("sensor_id", "unknown")
                producer.send(KAFKA_TOPIC, key=sensor_id.encode(), value=data)
            except Exception as kfk_e:
                print(f"Kafka 전송 실패: {kfk_e}")
                
    except Exception as ws_e:
        print(f"WebSocket error: {ws_e}")
