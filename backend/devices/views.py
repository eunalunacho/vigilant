from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import DeviceSerializer
from .models import DeviceModel
from fieldstaff.models import FieldStaffModel
from datetime import date


class GetDeviceView(APIView):

    def get(self, request):
        devices = DeviceModel.objects.all()
        serializer = DeviceSerializer(devices, many=True)
        
        device_list = [
            {"device_name": devices["name"], "battery": devices["battery_level"]}
            for devices in serializer.data
        ]
        
        return Response({"devices": device_list}, status=status.HTTP_200_OK)
    
    
class GetConnectedDeviceView(APIView):
    
    def get(self, request):
        user = request.user

        try:
            fieldstaff = FieldStaffModel.objects.get(user=user)
        except FieldStaffModel.DoesNotExist:
            return Response({"error": "Field staff profile not found."}, status=status.HTTP_404_NOT_FOUND)

        today = date.today()

        device = DeviceModel.objects.filter(
            last_connected_fieldstaff=fieldstaff,
            last_connected_at__date=today,
            status='connected'
        ).first()

        if device:
            return Response({
                "device_name": device.name,
                "battery": f"{device.battery_level}%",
            }, status=status.HTTP_200_OK)
        else:
            return Response({"error": "No connected device found for today."}, status=status.HTTP_404_NOT_FOUND)