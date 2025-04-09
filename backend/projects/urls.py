from django.urls import path
from .views import CreateProjectView, DivideProjectView, GetProjectView, GetPolygonView

app_name = "projects"
urlpatterns = [
    path('', GetProjectView.as_view(), name='get'),
    path('create/', CreateProjectView.as_view(), name='create'),
    path('divide/', DivideProjectView.as_view(), name='divide'),
    path('polygon/', GetPolygonView.as_view(), name='divide'),
]
