from django.db import models
from django.contrib.auth import get_user_model
from django.utils.timezone import now
from datetime import date

User = get_user_model()

class FieldStaffModel(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "field_staffs"
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="fieldstaff_profile")
    age = models.IntegerField(verbose_name="age")
    total_work_days = models.IntegerField(default=0, verbose_name="work_days")  # 출근 일수
    projects = models.ManyToManyField("projects.ProjectModel", blank=True, verbose_name="involved_projects")  # 프로젝트 참여 목록
    checkin_at = models.DateTimeField(null=True, blank=True)
    checkout_at = models.DateTimeField(null=True, blank=True)
    

    def __str__(self):
        return self.user.full_name
    
    @staticmethod
    def calculate_age(birth_date):
        today = date.today()
        return today.year - birth_date.year - ((today.month, today.day) < (birth_date.month, birth_date.day))



class FieldStaffDailyStats(models.Model):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "daily_stats"
        unique_together = ("field_staff", "stat_date")  # 같은 worker의 같은 날짜 데이터 중복 방지
        
    field_staff = models.ForeignKey(FieldStaffModel, on_delete=models.CASCADE, related_name="daily_stats")
    stat_date = models.DateField(auto_now_add=True, verbose_name="added_date")  # 데이터 기록 날짜
    total_steps = models.IntegerField(default=0, verbose_name="total_steps")
    average_heart_rate = models.FloatField(default=0.0, verbose_name="avg_heart_rate")

    def __str__(self):
        return f"{self.field_staff.user.username} - {self.stat_date}"