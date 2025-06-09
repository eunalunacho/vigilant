from django.urls import re_path
from accidents import consumers

websocket_urlpatterns = [
    re_path(r"ws/alert/$", consumers.AlertConsumer.as_asgi()),
]