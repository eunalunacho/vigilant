from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid
from datetime import date

class UserModel(AbstractUser):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "users"
    
    uuid = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    username = models.CharField(max_length=20, null=False, unique=True, verbose_name='Username') 
    password = models.CharField(max_length=30, null=False, verbose_name='Password')
    
    name = models.CharField(max_length=20, null=False, verbose_name='Name')    
    phonenumber = models.CharField(max_length=20, null = False, verbose_name='Phone Number')
    birthdate = models.DateField(null=False, verbose_name='Birth')
    role = models.CharField(max_length=50, null=False, verbose_name='Role')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Created At')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Updated At')

    def __str__(self):
        return self.username