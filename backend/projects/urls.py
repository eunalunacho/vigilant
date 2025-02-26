from django.urls import path
from .views import CreateProjectView

app_name = "projects"
urlpatterns = [
    path('create/', CreateProjectView.as_view(), name='create'),
]
