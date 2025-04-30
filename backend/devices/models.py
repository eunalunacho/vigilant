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