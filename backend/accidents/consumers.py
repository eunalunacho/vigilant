import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync
from django.utils import timezone
from devices.models import DeviceModel
from .models import AccidentModel

class AlertConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.channel_layer.group_add("alerts", self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard("alerts", self.channel_name)
        
    async def fire_alert(self, event):
        await self.send(text_data=json.dumps({
            'fire_detected': event['fire_detected']
        }))    

    # WebSocket으로 받은 사고 데이터 처리
    async def receive(self, text_data):
        data = json.loads(text_data)
        alert_type = data.get("type")  # fall, heart, report
        if alert_type in ["fall", "heart", "report"]:
            await self.handle_accident(data, alert_type)

    async def handle_accident(self, data, alert_type):
        serial_number = data.get("serial_number")
        if not serial_number:
            return

        # FieldStaff
        try:
            device = await database_sync_to_async(DeviceModel.objects.get)(serial_number=serial_number)
        except DeviceModel.DoesNotExist:
            return
        staff = device.last_connected_field_staff
        if not staff:
            return

        # 사고 기록
        description = (
            f"심박수: {data.get('bpm')} bpm, "
            f"걸음 수: {data.get('stepCount')} steps, "
            f"온도: {data.get('temperature')}℃, "
            f"RHR: {data.get('RHR')}, MAWT: {data.get('MAWT')}, OI: {data.get('OI')}"
        )
        
        await database_sync_to_async(AccidentModel.objects.create)(
            fieldstaff=staff,
            project=device.project,
            accident_type=alert_type,
            latitude=data.get("lat"),
            longitude=data.get("lng"),
            description=description,
            timestamp=data.get("timestamp", timezone.now()),
        )

        # React에 알림 전송
        await self.notify_warning(alert_type, [data.get("lat"), data.get("lng")])
        
        
    async def notify_warning(self, alert_type, location):
        channel_layer = get_channel_layer()
        await channel_layer.group_send(
            'warnings',
            {
                'type': 'send_warning',
                'message': {
                    'type': alert_type,
                    'location': location
                }
            }
        )

        
        
class WarningConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.group_name = 'warnings'
        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def send_warning(self, event):
        await self.send(text_data=json.dumps(event["message"]))
 