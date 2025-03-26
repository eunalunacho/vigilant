from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import DeviceSerializer
from .models import DeviceModel
from rest_framework.permissions import IsAuthenticated

# Create your views here.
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
    