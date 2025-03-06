from django.urls import path
from .views import CreateProjectView, DivideProjectView

app_name = "projects"
urlpatterns = [
    path('create/', CreateProjectView.as_view(), name='create'),
    path('divide/', DivideProjectView.as_view(), name='divide'),
]
