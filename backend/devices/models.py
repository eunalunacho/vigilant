from django.db import models
from fieldstaff.models import FieldStaffModel
from projects.models import ProjectModel

class DeviceModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "devices"
        
    STATUS_CHOICES = [
        ("connected", "Connected"),
        ("disconnected", "Disconnected"),
    ]
        
    serial_number = models.CharField(max_length=50, unique=True, verbose_name="serial_number")  
    name = models.CharField(max_length=20, null=False, verbose_name='Name')
    battery_level = models.IntegerField(default=100, verbose_name="battery_percentage")  # (0~100)
    project = models.ForeignKey(ProjectModel, on_delete=models.CASCADE, related_name="device", null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="disconnected", verbose_name="status")
    last_connected_at = models.DateTimeField(null=True, blank=True, verbose_name="last_connected_at") 
    last_connected_field_staff = models.ForeignKey(
        FieldStaffModel, null=True, blank=True, on_delete=models.SET_NULL, related_name="last_device", verbose_name="last_connected_fieldstaff"
    )
    

    def __str__(self):
        return f"{self.name}({self.serial_number})"
    
    
# class SensorData(models.Model):
#     # 위치 정보
#     lat = models.FloatField()          # 위도
#     lng = models.FloatField()          # 경도
#     alt = models.FloatField()          # 고도 (m)

#     # 가속도 센서 (x, y, z)
#     accel_x = models.FloatField()
#     accel_y = models.FloatField()
#     accel_z = models.FloatField()

#     # 자이로 센서 (x, y, z)
#     gyro_x = models.FloatField()
#     gyro_y = models.FloatField()
#     gyro_z = models.FloatField()

#     # 센서 데이터
#     temperature = models.FloatField(help_text="온도 (℃)")
#     accelMag = models.FloatField(help_text="가속도 벡터 크기")
#     gyroMag = models.FloatField(help_text="자이로 벡터 크기")
#     filteredY = models.FloatField(help_text="필터링된 Y축 가속도")

#     # 생체 및 상태 정보
#     bpm = models.IntegerField(default=0, help_text="심박수")
#     numSatellites = models.IntegerField(default=0, help_text="GPS 위성 수")
#     stepCount = models.IntegerField(default=0, help_text="걸음 수")
#     fallDetected = models.BooleanField(default=False, help_text="낙상 감지 여부")

#     # 작업 강도 관련
#     RHR = models.FloatField(default=0.0, help_text="안정 시 심박수")
#     MAWT = models.FloatField(default=0.0, help_text="작업 허용 시간")
#     OI = models.FloatField(default=0.0, help_text="작업 강도 지수")

#     # 수신 시각
#     timestamp = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"SensorData @ ({self.lat}, {self.lng}) [{self.timestamp}]"      