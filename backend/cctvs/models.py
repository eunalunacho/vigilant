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
        
    device_id = models.CharField(max_length=50, unique=True, verbose_name="device_id")  
    cctv_name = models.CharField(max_length=50, unique=True, verbose_name="cctv_name")
    cctv_url = models.CharField(max_length=100, unique=True, verbose_name="cctv_url")
    start_date = models.DateField(default=datetime.date.today, verbose_name="start_date")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="disconnected", verbose_name="status")
    cctv_location = models.JSONField(verbose_name="cctv_location")
    connected_project = models.ForeignKey(ProjectModel, on_delete=models.CASCADE, related_name="cctvs", null=True, blank=True)
    

    def __str__(self):
        return f"{self.cctv_name}"
