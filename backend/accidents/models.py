from django.db import models
from django.utils import timezone
from projects.models import ProjectModel
from fieldstaff.models import FieldStaffModel

class AccidentModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "accidents"
    
    ACCIDENT_CHOICES = [
        ('fall', '추락'),
        ('fire', '화재'),
    ]
    
    field_staff = models.ForeignKey(FieldStaffModel, on_delete=models.CASCADE, related_name="accidents")
    project = models.ForeignKey(ProjectModel, on_delete=models.CASCADE, related_name="accidents")
    accident_type = models.CharField(max_length=25, choices=ACCIDENT_CHOICES, verbose_name="Accident Type")
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    occurred_at = models.DateTimeField(default=timezone.now, verbose_name="Occured Date")
    description = models.TextField(verbose_name="Accident Description")
    # section = 
    
