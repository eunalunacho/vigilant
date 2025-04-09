from rest_framework import serializers
from .models import CctvModel

class CctvModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = CctvModel
        fields = ['device_id', 'cctv_name', 'cctv_url', 'start_date', 'status', 'cctv_location', 'connected_project']
        