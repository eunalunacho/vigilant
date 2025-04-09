from django.urls import path
from .views import GetDeviceView, GetConnectedDeviceView

app_name = 'devices'
urlpatterns = [
  path('', GetDeviceView.as_view(), name='get'),
  path('connected/', GetConnectedDeviceView.as_view(), name='connected'),
]
