from django.apps import AppConfig


class FieldStaffConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'fieldstaff'

    def ready(self):
        import fieldstaff.signals