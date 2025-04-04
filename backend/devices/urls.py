from django.urls import path
from .views import GetDeviceView

app_name = 'devices'
urlpatterns = [
  path('', GetDeviceView.as_view(), name='get'),
]
