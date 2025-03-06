from rest_framework import serializers
from .models import UserModel 
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password 
     # Django의 기본 pw 검증 도구

# 공통으로 사용되는 함수 정의의
class BaseUserSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = UserModel
        fields = ['image_url'] 

    def get_image_url(self, obj):
        request = self.context.get('request')
        if obj.image and hasattr(obj.image, 'url'):
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return None
    
    

# 회원가입 
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password], # 비밀번호에 대한 검증
    )
    
    class Meta:
        model = UserModel
        fields = ['username', 'full_name', 'password', 'phone_number', 'birth_date', 'role'] 

    # CREATE 요청에 대해 create 메서드를 오버라이딩
    def create(self, validated_data):
        role = validated_data.get('role')
        is_staff = True if role == 'manager' else False # role에 따라 권한 설정
        
        user = UserModel.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password'],
            full_name=validated_data['full_name'],
            phone_number=validated_data['phone_number'],
            birth_date=validated_data['birth_date'],
            role=validated_data['role'],
            is_staff=is_staff,
            is_active=True
        )
        user.set_password(validated_data['password'])
        user.save()
        return user


 
class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(username=data['username'], password=data['password'])
        if not user:
            raise serializers.ValidationError("아이디 또는 비밀번호가 올바르지 않습니다.")
        return {"user": user}
    
    

class LoginInfoSerializer(BaseUserSerializer):
    class Meta(BaseUserSerializer.Meta):
        model = UserModel
        fields = ['full_name', 'role', 'image_url']

    
    
# class ProfileDetailSerializer(BaseUserSerializer):
#     class Meta(BaseUserSerializer.Meta):
#         model = UserModel
#         fields = ['username', 'full_name', 'phone_number', 'birth_date', 'role', 'image_url']


class UpdateProfileSerializer(BaseUserSerializer):
    class Meta(BaseUserSerializer.Meta):
        model = UserModel
        fields = ['username', 'full_name', 'password', 'phone_number', 'birth_date', 'role', 'image_url']  # 필요한 필드 추가 가능
        extra_kwargs = {'username': {'read_only': True}, 'role': {'read_only': True}}
        
        