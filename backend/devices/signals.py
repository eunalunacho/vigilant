from django.db.models.signals import post_save
from django.dispatch import receiver
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from .models import SensorDataModel
from fieldstaff.models import FieldStaffDailyStats

@receiver(post_save, sender=SensorDataModel)
def send_sensor_data(sender, instance, created, **kwargs):
    if not created:
        return

    field_staff = instance.field_staff
    projects = field_staff.projects.all()
    channel_layer = get_channel_layer()
    
    recent_stats = (
        FieldStaffDailyStats.objects.filter(field_staff=field_staff)
        .order_by('-stat_date')[:10]
    )
    steps_sequence = [
        {"date": stat.stat_date.strftime("%Y-%m-%d"), "steps": stat.total_steps}
        for stat in reversed(recent_stats)
    ]

    for project in projects:
        group_name = project.project_name

        data = {
            "full_name": field_staff.user.full_name,
            "current_steps": instance.stepCount,
            "bpm": instance.bpm,
            "location": {
                "lat": instance.lat,
                "lng": instance.lng,
            },
            "image_url": field_staff.user.profile_image.url if field_staff.user.profile_image else False,
            "timestamp": instance.timestamp.strftime('%Y-%m-%d %H:%M:%S'),
            "steps_sequence": steps_sequence,
        }

        # 그룹으로 비동기 전송
        async_to_sync(channel_layer.group_send)(
            group_name,
            {
                'type': 'send_worker_data',  # Consumer 메소드 이름
                'data': data,
            }
        )