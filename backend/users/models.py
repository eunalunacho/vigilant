from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid

class UserModel(AbstractUser):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "users"
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    username = models.CharField(max_length=20, null=False, unique=True, verbose_name='Username') 
    password = models.CharField(max_length=128, null=False, verbose_name='Password')
    
    full_name = models.CharField(max_length=20, null=False, verbose_name='Name')    
    phone_number = models.CharField(max_length=20, null = False, verbose_name='Phone Number')
    birth_date = models.DateField(null=False, verbose_name='Birth')
    role = models.CharField(max_length=50, null=False, verbose_name='Role')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Updated At')
    
    # 사용하지 않는 기본 column 비활성화 
    first_name = None
    last_name = None
    email = None

    def __str__(self):
        return self.username