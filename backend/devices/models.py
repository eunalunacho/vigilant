from django.db import models
from workers.models import WorkerModel

class DeviceModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "devices"
        
    device_id = models.CharField(max_length=50, unique=True)  
    battery = models.IntegerField(default=100)  # (0~100)
    last_connected_at = models.DateTimeField(null=True, blank=True) 
    last_connected_worker = models.ForeignKey(
        WorkerModel, null=True, blank=True, on_delete=models.SET_NULL, related_name="last_device"
    )

    def __str__(self):
        return f"{self.device_id}"



class WorkerHealthData(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "workerhealth"
        
    worker = models.ForeignKey(WorkerModel, on_delete=models.CASCADE, related_name="health_data")
    device = models.ForeignKey(DeviceModel, on_delete=models.CASCADE, related_name="health_records")
    timestamp = models.DateTimeField(auto_now_add=True)  
    
    steps = models.IntegerField(default=0)
    heart_rate = models.FloatField(default=0.0)
    angle = models.FloatField(default=0.0)  

    class Meta:
        indexes = [
            models.Index(fields=["worker", "timestamp"]),
        ]

    def __str__(self):
        return f"{self.worker.user.username} - {self.timestamp}"