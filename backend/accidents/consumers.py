import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from channels.layers import get_channel_layer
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

    async def receive(self, text_data):
        data = json.loads(text_data)
        await self.handle_accident(data)

    async def handle_accident(self, data):
        serial_number = data.get("serial_number")
        if not serial_number:
            return

        # FieldStaff 찾기
        try:
            device = await database_sync_to_async(DeviceModel.objects.get)(serial_number=serial_number)
        except DeviceModel.DoesNotExist:
            return

        staff = device.last_connected_field_staff
        if not staff:
            return

        # 사고 DB 기록
        description = (
            f"심박수: {data.get('bpm')} bpm, "
            f"걸음 수: {data.get('stepCount')} steps, "
            f"온도: {data.get('temperature')}℃, "
            f"RHR: {data.get('RHR')}, MAWT: {data.get('MAWT')}, OI: {data.get('OI')}"
        )
        
        await database_sync_to_async(AccidentModel.objects.create)(
            fieldstaff=staff,
            project=device.project,
            accident_type="fall",
            latitude=data.get("lat"),
            longitude=data.get("lng"),
            description=description,
            timestamp=data.get("timestamp", timezone.now()),
        )

        # React로 알림 전송
        await self.channel_layer.group_send(
            "alerts",
            {
                "type": "send_alert",
                "message": f"⚠️ {staff.name} 작업자가 추락했습니다!",
                "serial_number": serial_number,
                "data": data,
            }
        )

    async def send_alert(self, event):
        # 메시지를 React로 그대로 전송
        await self.send(text_data=json.dumps({
            "message": event["message"],
            "serial_number": event["serial_number"],
            "data": event["data"],
        }))