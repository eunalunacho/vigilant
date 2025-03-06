from django.db import models
from django.contrib.auth import get_user_model
from django.utils.timezone import now
from datetime import date

User = get_user_model()

class WorkerModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "workers"
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="worker_profile")
    age = models.IntegerField()
    work_days = models.IntegerField(default=0)  # 출근 일수
    projects = models.ManyToManyField("projects.ProjectModel", blank=True)  # 프로젝트 참여 목록
    today_checkin = models.DateTimeField(null=True, blank=True)
    today_checkout = models.DateTimeField(null=True, blank=True)
    today_steps = models.IntegerField(default=0)
    today_avg_heart_rate = models.FloatField(default=0.0)
    

    def __str__(self):
        return self.full_name
    
    @staticmethod
    def calculate_age(birth_date):
        today = date.today()
        return today.year - birth_date.year - ((today.month, today.day) < (birth_date.month, birth_date.day))



class WorkerDailyStats(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "workerdailystats"
        
    worker = models.ForeignKey(WorkerModel, on_delete=models.CASCADE, related_name="daily_stats")
    date = models.DateField(auto_now_add=True)  # 데이터 기록 날짜
    total_steps = models.IntegerField(default=0)
    avg_heart_rate = models.FloatField(default=0.0)

    class Meta:
        unique_together = ("worker", "date")  # 같은 worker의 같은 날짜 데이터 중복 방지

    def __str__(self):
        return f"{self.worker.user.username} - {self.date}"