from rest_framework import serializers
from django.contrib.auth.hashers import make_password
from .models import UserModel 
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password 
     # Django의 기본 pw 검증 도구


# 회원가입 
class RegisterSerializer(serializers.ModelSerializer):
    # 프론트엔드 데이터키와 일치시킴
    username = serializers.CharField(source='userID')  
    name = serializers.CharField(source='userName')  
    phonenumber = serializers.CharField(source='phoneNumber')  
    birthdate = serializers.DateField(source='birthDate')  
    role = serializers.CharField()

    password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password], # 비밀번호에 대한 검증
    )
    # password2 = serializers.CharField( # 비밀번호 확인을 위한 필드
    #     write_only=True,
    #     required=True,
    # )

    class Meta:
        model = UserModel
        fields = ['username', 'name', 'password', 'phonenumber', 'birthdate', 'role'] # 'password2', 

    # def validate(self, data): # password과 password2의 일치 여부 확인
    #     if data['password'] != data['password2']:
    #         raise serializers.ValidationError(
    #             {"password": "Password fields didn't match."})
    #     return data
    def validate(self, data):
        print(f"Validated data: {data}")  # 이곳에서 매핑된 데이터 확인
        return data

    def create(self, validated_data):
        # CREATE 요청에 대해 create 메서드를 오버라이딩

        user = UserModel.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password'],
            name=validated_data['name'],
            phonenumber=validated_data['phonenumber'],
            birthdate=validated_data['birthdate'],
            role=validated_data['role'],
        )
        print("what")
        print(user)
        print("save ok")
        return user.save()
    
    
class LoginSerializer(serializers.Serializer):
    id = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(id=data['username'], password=data['password'])
        if not user:
            raise serializers.ValidationError("아이디 또는 비밀번호가 올바르지 않습니다.")
        return {"user": user}