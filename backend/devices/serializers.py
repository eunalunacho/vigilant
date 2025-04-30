from rest_framework import serializers
from .models import DeviceModel

class DeviceSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeviceModel
        fields = ['name', 'battery_level', 'last_connected_at', 'last_connected_field_staff']