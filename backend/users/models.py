from django.db import models
from django.contrib.auth.models import AbstractUser
from django.contrib.auth.models import BaseUserManager
import uuid

# email 작성을 피하기 위한 커스텀 
class UserManager(BaseUserManager):
    def create_user(self, username, password=None, **extra_fields):
        if not username:
            raise ValueError("The Username field must be set")
        
        
        extra_fields.setdefault('is_active', True)
        user = self.model(username=username, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, username, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)

        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser must have is_staff=True.')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_superuser=True.')

        return self.create_user(username, password, **extra_fields)
    
    
    
class UserModel(AbstractUser):
    class Meta: # 데이터베이스 모델 정보가 담긴 공간 
        db_table = "users"
    
    objects = UserManager()  # 이메일 입력을 피하기 위해해 UserManager 연결
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    username = models.CharField(max_length=20, null=False, unique=True, verbose_name='Username') 
    password = models.CharField(max_length=128, null=False, verbose_name='Password')
    
    full_name = models.CharField(max_length=20, null=False, verbose_name='Name')    
    phone_number = models.CharField(max_length=20, null = False, verbose_name='Phone Number')
    birth_date = models.DateField(null=False, verbose_name='Birth')
    role = models.CharField(max_length=50, null=False, verbose_name='Role')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Updated At')
    profile_image = models.ImageField(upload_to='user_images/', null=True, blank=True)
    
    # 사용하지 않는 기본 column 비활성화 
    first_name = None
    last_name = None
    email = None

    def __str__(self):
        return self.username
    

