from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import DeviceSerializer
from .models import DeviceModel
from fieldstaff.models import FieldStaffModel
from rest_framework.permissions import IsAuthenticated
from datetime import date


class GetDeviceView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        devices = DeviceModel.objects.all()
        serializer = DeviceSerializer(devices, many=True)
        
        device_list = [
            {"device_name": devices["device_name"], "battery": devices["battery"]}
            for devices in serializer.data
        ]
        response_data = {
            "devices": device_list,
        }

        return Response(response_data, status=status.HTTP_200_OK)
    
    
class GetConnectedDeviceView(APIView):
    # permission_classes = [IsAuthenticated]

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
                "device_name": device.device_id,
                "battery": f"{device.battery}%",
            }, status=status.HTTP_200_OK)
        else:
            return Response({"error": "No connected device found for today."}, status=status.HTTP_404_NOT_FOUND)