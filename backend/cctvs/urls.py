from django.urls import path
from .views import GetCctvView, CreateCctvView

app_name = 'cctvs'
urlpatterns = [
  path('', GetCctvView.as_view(), name='get'),
  path('create/', CreateCctvView.as_view(), name='connected'),
]