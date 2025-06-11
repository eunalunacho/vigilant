from django.urls import re_path
from devices import consumers

websocket_urlpatterns = [
    re_path(r'ws/sensor/$', consumers.SensorConsumer.as_asgi()),
    re_path(r'ws/projectworkers/$', consumers.WorkersConsumer.as_asgi()),
]