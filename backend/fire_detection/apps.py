# fire_detection/apps.py
from django.apps import AppConfig

class FireDetectionConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'fire_detection'
    
    def ready(self):
        from .stream import streamer
        streamer.start()
