from rest_framework import serializers
from .models import ProjectModel

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectModel
        fields = ['project_name', 'budget', 'project_description', 'polygon_path']