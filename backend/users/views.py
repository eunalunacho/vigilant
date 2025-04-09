from rest_framework import status
from rest_framework.views import APIView
from django.views import View
from rest_framework.response import Response
from django.http import JsonResponse
from .serializers import LoginSerializer, RegisterSerializer, LoginInfoSerializer, UpdateProfileSerializer
from django.middleware.csrf import get_token
from django.contrib.auth import login
from django.contrib.auth import logout
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.views.decorators.csrf import ensure_csrf_cookie
from django.utils.decorators import method_decorator




class RegisterView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        print(request.data)
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Success"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
    
class LoginView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data["data"]
            login(request, user)  # Django 세션을 이용한 로그인
            
            user_data = LoginInfoSerializer(user, context={'request': request}).data
            print("login ok")
            return Response({"message": "Success",
                             "full_name": user_data.get("full_name"),
                             "role": user_data.get("role"),
                             "image_url": user_data.get("image_url")
                             }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
    
class GetLoginInfoView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user_data = LoginInfoSerializer(request.user)
        return Response(user_data.data) # 로드 안되면 여기 코드 확인 



class EditProfileView(APIView):
    # permission_classes = [IsAuthenticated]
    
    # 프로필 수정할 때 기존 정보 불러오기
#   def get(self, request):
#       serializer = ProfileDetailSerializer(request.user)
#       return Response(serializer.data)

    # 프로필 수정 
    def put(self, request):
        user = request.user
        serializer = UpdateProfileSerializer(user, data=request.data, partial=True)

        if serializer.is_valid():
            updated_fields = []
            for field, value in serializer.validated_data.items():
                if field == "password":
                    if not user.check_password(value):  # 기존 비밀번호와 다른 경우에만 업데이트
                        user.set_password(value)  
                        updated_fields.append("password")
                else:
                    if getattr(user, field) != value:  # 기존 값과 비교
                        setattr(user, field, value)
                        updated_fields.append(field)

            if updated_fields:
                user.save(update_fields=updated_fields)  # 변경된 필드만 저장
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# 로그아웃 (세션 만료 처리, csrf 토큰 만료 처리)
class LogoutView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        logout(request)
        return Response({"message": "Success"}, status=status.HTTP_200_OK)



class GetCSRFTokenView(APIView):
    permission_classes = [AllowAny]
    
    def get(self, request):
        csrf_token = get_token(request)
        response = Response({'csrfToken': csrf_token})
        
        response.set_cookie(
            key='csrftoken',
            value=csrf_token,
            httponly=True,  
            secure=False,   # 개발 환경에서는 False, 배포 시 True
            samesite='None'  
        )
        return response