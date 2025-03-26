from rest_framework import serializers
from .models import DeviceModel



class DeviceSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeviceModel
        fields = ['device_id', 'battery', 'last_connected_at', 'last_connected_fieldstaff']