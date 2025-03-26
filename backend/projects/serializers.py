from rest_framework import serializers
from .models import ProjectModel, SectionModel

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectModel
        fields = ['project_name', 'budget', 'project_description', 'start_date', 'end_date', 'polygon_path']
        
        
        
class SectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = SectionModel
        fields = ['section_name', 'section_description', 'polygon_path']
        
      