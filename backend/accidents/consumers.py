import json
from channels.generic.websocket import AsyncWebsocketConsumer
# from .models import SensorData

# class SensorConsumer(AsyncWebsocketConsumer):
#     async def connect(self):
#         await self.accept()

#     async def receive(self, text_data):
#         data = json.loads(text_data)
#         device_id = data.get('device_id')
#         heart_rate = data.get('heart_rate')
#         accel_x = data.get('accel_x')
#         timestamp = data.get('timestamp')

#         # 데이터 저장
#         await self.save_sensor_data(device_id, heart_rate, accel_x, timestamp)

#     async def save_sensor_data(self, device_id, heart_rate, accel_x, timestamp):
#         SensorData.objects.create(
#             device_id=device_id,
#             heart_rate=heart_rate,
#             accel_x=accel_x,
#             timestamp=timestamp
#         )