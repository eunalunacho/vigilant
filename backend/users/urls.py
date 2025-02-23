from django.urls import path
from .views import RegisterView, LoginView
from django.contrib.auth import views as auth_views

app_name = "users"
urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='api_login'),
    path('logout/', auth_views.LogoutView.as_view(), name='api_logout'),
]