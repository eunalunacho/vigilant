from django.db import models

class FireEventModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "fire_events"
        
    timestamp = models.DateTimeField(auto_now_add=True)
    label = models.CharField(max_length=10)  # 'fire' or 'smoke'
    confidence = models.FloatField()
    bbox = models.JSONField()  # [x, y, w, h]
    
    def __str__(self):
        return f'{self.label} at {self.timestamp} (conf: {self.confidence})'