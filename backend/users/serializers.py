from rest_framework import serializers
# from django.contrib.auth.hashers import make_password
from .models import UserModel 
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password 
     # Django의 기본 pw 검증 도구


# 회원가입 
class RegisterSerializer(serializers.ModelSerializer):
    
    # 프론트엔드 데이터키와 일치시킴
    username = serializers.CharField(source='userID')  
    full_name = serializers.CharField(source='userName')  
    phone_number = serializers.CharField(source='phoneNumber')  
    birth_date = serializers.DateField(source='birthDate')  
    role = serializers.CharField()
    
    password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password], # 비밀번호에 대한 검증
    )
    
    class Meta:
        model = UserModel
        fields = ['username', 'full_name', 'password', 'phone_number', 'birth_date', 'role'] 

    
    def validate(self, data):
        print(f"Validated data: {data}")  # 이곳에서 매핑된 데이터 확인
        return data


    def create(self, validated_data):
        role = validated_data.pop('role', 'user')  # 기본값 'user'
        
        # role에 따라 권한 설정
        is_staff = False
        
        if role == 'manager':
            is_staff = True
        
        
        # CREATE 요청에 대해 create 메서드를 오버라이딩
            user = UserModel.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password'],
            name=validated_data['full_name'],
            phonenumber=validated_data['phone_number'],
            birthdate=validated_data['birth_date'],
            role=validated_data['role'],
            is_staff=is_staff,
            is_active=True
        )
            
        print(user)
        user.set_password(validated_data['password'])
        return user.save()
    
    
class LoginSerializer(serializers.Serializer):
    id = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(id=data['username'], password=data['password'])
        if not user:
            raise serializers.ValidationError("아이디 또는 비밀번호가 올바르지 않습니다.")
        return {"user": user}