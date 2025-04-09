from django.db import models
from fieldstaff.models import FieldStaffModel

class DeviceModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "devices"
        
    STATUS_CHOICES = [
        ("connected", "Connected"),
        ("disconnected", "Disconnected"),
    ]
        
    device_id = models.CharField(max_length=50, unique=True, verbose_name="device_id")  
    battery = models.IntegerField(default=100, verbose_name="battery_percentage")  # (0~100)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="disconnected", verbose_name="status")
    last_connected_at = models.DateTimeField(null=True, blank=True, verbose_name="last_connected_at") 
    last_connected_fieldstaff = models.ForeignKey(
        FieldStaffModel, null=True, blank=True, on_delete=models.SET_NULL, related_name="last_device", verbose_name="last_connected_fieldstaff"
    )
    

    def __str__(self):
        return f"{self.device_id}"



class FieldStaffHealthData(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "staff_health"
        
    fieldstaff = models.ForeignKey(FieldStaffModel, on_delete=models.CASCADE, related_name="health_data", verbose_name="fieldstaff")
    device = models.ForeignKey(DeviceModel, on_delete=models.CASCADE, related_name="health_records", verbose_name="device")
    timestamp = models.DateTimeField(auto_now_add=True)  
    
    steps = models.IntegerField(default=0, verbose_name="steps")
    heart_rate = models.FloatField(default=0.0, verbose_name="hear_rate")
    angle = models.FloatField(default=0.0, verbose_name="angle")  


    class Meta:
        indexes = [
            models.Index(fields=["fieldstaff", "timestamp"]),
        ]

    def __str__(self):
        return f"{self.fieldstaff.user.username} - {self.timestamp}"