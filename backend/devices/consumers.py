import json
from channels.generic.websocket import AsyncWebsocketConsumer
from .models import SensorDataModel
from devices.models import DeviceModel
from asgiref.sync import sync_to_async

class SensorConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()
        print("WebSocket 연결됨")

    async def disconnect(self, close_code):
        print("WebSocket 연결 해제됨")

    async def receive(self, text_data):
        try:
            data = json.loads(text_data)
            print("수신한 센서 데이터:", data)
            
            serial_number = data.get("serial_number")
            if not serial_number:
                raise ValueError("serial_number가 전송되지 않았습니다.")

            # Device와 관련 작업자 가져오기 (sync_to_async로 비동기 전환)
            device = await sync_to_async(DeviceModel.objects.get)(serial_number=serial_number)
            field_staff = device.last_connected_field_staff

            # 센서 데이터 파싱
            sensor = SensorDataModel(
                device=device,
                field_staff=field_staff,
                
                lat=data.get('lat'),
                lng=data.get('lng'),
                alt=data.get('alt'),

                temperature=data.get('temperature'),
                bpm=data.get('bpm', 0),
                stepCount=data.get('stepCount', 0),
                fallDetected=data.get('fallDetected', False),

                RHR=data.get('RHR', 0.0),
                MAWT=data.get('MAWT', 0.0),
                OI=data.get('OI', 0.0),

                timestamp=data.get('timestamp', 0.0)  # 센서 전송 시각
            )
            sensor.save()

            await self.send(text_data=json.dumps({"status": "success"}))

        except Exception as e:
            print("⚠️오류 발생:", str(e))
            await self.send(text_data=json.dumps({"status": "error", "message": str(e)}))
            
        except DeviceModel.DoesNotExist:
            error_msg = f"해당 serial number에 대한 디바이스를 찾을 수 없습니다: {data.get('serial_number')}"
            print("⚠️오류:", error_msg)
            await self.send(text_data=json.dumps({"status": "error", "message": error_msg}))