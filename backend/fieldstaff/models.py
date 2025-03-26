from django.db import models
from django.contrib.auth import get_user_model
from django.utils.timezone import now
from datetime import date

User = get_user_model()

class FieldStaffModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "fieldstaff"
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="fieldstaff_profile")
    age = models.IntegerField(verbose_name="age")
    work_days = models.IntegerField(default=0, verbose_name="work_days")  # 출근 일수
    projects = models.ManyToManyField("projects.ProjectModel", blank=True, verbose_name="involved_projects")  # 프로젝트 참여 목록
    today_checkin = models.DateTimeField(null=True, blank=True)
    today_checkout = models.DateTimeField(null=True, blank=True)
    today_steps = models.IntegerField(default=0)
    today_avg_heart_rate = models.FloatField(default=0.0)
    

    def __str__(self):
        return self.user.full_name
    
    @staticmethod
    def calculate_age(birth_date):
        today = date.today()
        return today.year - birth_date.year - ((today.month, today.day) < (birth_date.month, birth_date.day))



class FieldStaffDailyStats(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "fieldstaffdaily"
        
    fieldstaff = models.ForeignKey(FieldStaffModel, on_delete=models.CASCADE, related_name="daily_stats")
    date = models.DateField(auto_now_add=True, verbose_name="added_date")  # 데이터 기록 날짜
    total_steps = models.IntegerField(default=0, verbose_name="total_steps")
    avg_heart_rate = models.FloatField(default=0.0, verbose_name="avg_heart_rate")

    class Meta:
        unique_together = ("fieldstaff", "date")  # 같은 worker의 같은 날짜 데이터 중복 방지

    def __str__(self):
        return f"{self.fieldstaff.user.username} - {self.date}"