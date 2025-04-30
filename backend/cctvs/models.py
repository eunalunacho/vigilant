from django.db import models
from projects.models import ProjectModel
import datetime

class CctvModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "cctvs"
        
    STATUS_CHOICES = [
        ("connected", "Connected"),
        ("disconnected", "Disconnected"),
    ]
        
    serial_number = models.CharField(max_length=50, unique=True, verbose_name="device_id")  
    name = models.CharField(max_length=50, unique=True, verbose_name="cctv_name")
    project = models.ForeignKey(ProjectModel, on_delete=models.CASCADE, related_name="cctvs", null=True, blank=True)
    stream_url	 = models.CharField(max_length=100, unique=True, verbose_name="cctv_url")
    updated_at = models.DateField(default=datetime.date.today, verbose_name="start_date")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="disconnected", verbose_name="status")
    location = models.JSONField(verbose_name="cctv_location")
    

    def __str__(self):
        return f"{self.name}({self.serial_number})"
