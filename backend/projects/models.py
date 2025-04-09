from django.db import models
from django.core.exceptions import ValidationError
import datetime

class ProjectModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "projects"
    
    STATUS_CHOICES = [
        ('ongoing', '진행 중'),
        ('completed', '완료'),
        ('pending', '대기 중'),
    ]
    
    project_name = models.CharField(max_length=255, verbose_name="Project Name")
    budget = models.CharField(max_length=25,verbose_name="Budget")
    project_description = models.TextField(verbose_name="Project Description")  # 긴 텍스트
    polygon_path = models.JSONField(verbose_name="Polygon Path")  # JSON
    start_date = models.DateField(default=datetime.date.today, verbose_name="Start Date")
    end_date = models.DateField(verbose_name="End Date", blank=True, null=True)
    status = models.CharField(max_length=25, choices=STATUS_CHOICES, default='pending', verbose_name="Status")
    
    
    def clean(self):
        if self.start_date and self.end_date and self.start_date > self.end_date:
            raise ValidationError("Start date cannot be later than end date.")
        
        
    def save(self, *args, **kwargs):
        today = datetime.date.today()
        
        if self.start_date and self.end_date:
            if today < self.start_date:
                self.status = 'pending'
            elif today >= self.start_date and today <= self.end_date:
                self.status = 'ongoing'
            elif today > self.end_date:
                self.status = 'completed'
        elif self.start_date and not self.end_date:
            if today < self.start_date:
                self.status = 'pending'
            else:
                self.status = 'ongoing'
        elif not self.start_date and self.end_date:
            pass
        
        super().save(*args, **kwargs)
            

    def __str__(self):
        return self.project_name
    


class SectionModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "sections"
        
    section_name = models.CharField(max_length=255, verbose_name="Project Name")
    section_description = models.TextField(verbose_name="Project Description")  # 긴 텍스트
    project_name = models.CharField(max_length=255, verbose_name="Project Name")
    polygon_path = models.JSONField(verbose_name="Polygon Path")  # JSON
    
    def __str__(self):
        return self.section_name