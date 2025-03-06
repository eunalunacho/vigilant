from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import LoginSerializer, RegisterSerializer, LoginInfoSerializer, UpdateProfileSerializer
from django.contrib.auth import login
from django.contrib.auth import logout
from rest_framework.permissions import IsAuthenticated


class RegisterView(APIView):
    def post(self, request):
        print(request.data)
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Success"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
    
class LoginView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data["data"]
            login(request, user)  # Django 세션을 이용한 로그인
            
            user_data = LoginInfoSerializer(user, context={'request': request}).data
            print("login ok")
            return Response({"message": "Success",
                             "data": user_data
                             }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
    
class GetLoginInfoView(APIView):
    # permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = LoginInfoSerializer(request.user)
        return Response(serializer.data)



# class GetProfileDetailView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         serializer = ProfileDetailSerializer(request.user)
#         return Response(serializer.data)



class EditProfileView(APIView):
    permission_classes = [IsAuthenticated]

#   def get(self, request):
#       serializer = ProfileDetailSerializer(request.user)
#       return Response(serializer.data)

    def put(self, request):
        print(request.user.is_authenticated)
        user = request.user
        serializer = UpdateProfileSerializer(user, data=request.data, partial=True)

        if serializer.is_valid():
            updated_fields = []
            for field, value in serializer.validated_data.items():
                if field == "password":
                    if not user.check_password(value):  # 기존 비밀번호와 다른 경우에만 업데이트
                        user.set_password(value)  # 안전하게 비밀번호 저장
                        updated_fields.append("password")
                else:
                    if getattr(user, field) != value:  # 기존 값과 비교
                        setattr(user, field, value)
                        updated_fields.append(field)

            if updated_fields:
                user.save(update_fields=updated_fields)  # 변경된 필드만 저장
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class LogoutView(APIView):
    def post(self, request):
        logout(request)
        return Response({"message": "Success"}, status=status.HTTP_200_OK)


