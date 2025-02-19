from .models import UserModel # from users.models import *
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import RegisterSerializer
from django.contrib.auth import login
from .serializers import LoginSerializer
from django.contrib.auth import logout

class LoginView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data["user"]
            login(request, user)  # Django 세션을 이용한 로그인
            return Response({"message": "로그인 성공!"}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
# # Create your views here.
# def login_view(request):
#     if request.method == 'POST':
#         account = request.POST.get('account')

#         if account == 'login':
#             email = request.POST.get('email')
#             password = request.POST.get('password')
            
#             userObject = authenticate(email = email, password = password)

#             if userObject is not None:
#                 login(request, userObject)
                
#             else:
#                 print('fail')
                
#         else:
#             return redirect('user/join.html')
    
#     else:
#         pass
    
#     return render(request, 'login.html')
    
    
class LogoutView(APIView):
    def post(self, request):
        logout(request)
        return Response({"message": "로그아웃 완료!"}, status=status.HTTP_200_OK)

class RegisterView(APIView):
    # def get(self, request):
    #     # GET 요청은 일반적으로 프론트엔드에서 처리하므로 빈 응답 반환
    #     return Response({"message": "Use POST to register a new user"}, status=status.HTTP_200_OK)

    def post(self, request):
        
        serializer = RegisterSerializer(data=request.data)
        print(serializer)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "회원가입 성공!"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)