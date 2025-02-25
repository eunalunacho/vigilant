from django.db import models

class ProjectModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "projects"
        
    project_name = models.CharField(max_length=255, verbose_name="Project Name")
    budget = models.DecimalField(max_digits=10, decimal_places=2, verbose_name="Budget")
    project_description = models.TextField(verbose_name="Project Description")  # 긴 텍스트
    polygon_path = models.JSONField(verbose_name="Polygon Path")  # JSON

    def __str__(self):
        return self.project_name