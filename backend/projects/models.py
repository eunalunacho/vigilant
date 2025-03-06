from django.db import models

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
    status = models.CharField(max_length=25, choices=STATUS_CHOICES, default='ongoing', verbose_name="Status")

    def __str__(self):
        return self.project_name
    


class SectionModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "sections"
        
    section_name = models.CharField(max_length=255, verbose_name="Project Name")
    section_description = models.TextField(verbose_name="Project Description")  # 긴 텍스트
    polygon_path = models.JSONField(verbose_name="Polygon Path")  # JSON
    
    def __str__(self):
        return self.section_name