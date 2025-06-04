from django.urls import path
from .views import RegisterView, LoginView, EditProfileView, GetLoginInfoView #UserBasicInfoView
from django.contrib.auth import views as auth_views

app_name = "users"
urlpatterns = [
    path('', GetLoginInfoView.as_view(), name='load'),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    path('edit/', EditProfileView.as_view(), name='edit_profile'),
    #path('info/', UserBasicInfoView.as_view(), name='info'),
]