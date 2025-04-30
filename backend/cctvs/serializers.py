from rest_framework import serializers
from .models import CctvModel

class CctvModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = CctvModel
        fields = ['serial_number', 'name', 'stream_url', 'updated_at', 'status', 'location', 'project']
        
    # 추후 request 입력에 맞춰 수정