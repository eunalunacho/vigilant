from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth import get_user_model
from .models import FieldStaffModel

User = get_user_model()

@receiver(post_save, sender=User)
def create_worker_profile(sender, instance, created, **kwargs):
    if created and instance.role == "worker":
        FieldStaffModel.objects.create(
            user = instance,
            age = FieldStaffModel.calculate_age(instance.birth_date),
            )
    
    
        
"""User 정보가 업데이트되면 WorkerProfile도 업데이트"""
@receiver(post_save, sender=User)
def update_worker_profile(sender, instance, **kwargs):
    if hasattr(instance, "worker_profile"):
        fieldstaff = instance.worker_profile
        fieldstaff.full_name = instance.full_name
        fieldstaff.username = instance.username
        fieldstaff.age = FieldStaffModel.calculate_age(instance.birth_date)
        fieldstaff.save()