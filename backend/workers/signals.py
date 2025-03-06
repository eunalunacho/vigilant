from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth import get_user_model
from .models import WorkerModel

User = get_user_model()

@receiver(post_save, sender=User)
def create_worker_profile(sender, instance, created, **kwargs):
    if created and instance.role == "worker":
        WorkerModel.objects.create(
            user = instance,
            age = WorkerModel.calculate_age(instance.birth_date),
            )
    
    
        
"""User 정보가 업데이트되면 WorkerProfile도 업데이트"""
@receiver(post_save, sender=User)
def update_worker_profile(sender, instance, **kwargs):
    if hasattr(instance, "worker_profile"):
        worker = instance.worker_profile
        worker.full_name = instance.full_name
        worker.username = instance.username
        worker.age = WorkerModel.calculate_age(instance.birth_date)
        worker.save()