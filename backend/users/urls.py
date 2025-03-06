from django.urls import path
from .views import RegisterView, LoginView, EditProfileView
from django.contrib.auth import views as auth_views

app_name = "users"
urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    path('edit/', EditProfileView.as_view(), name='edit_profile'),
]