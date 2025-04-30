from rest_framework import serializers
from .models import ProjectModel, SectionModel

class ProjectSerializer(serializers.ModelSerializer):
    
    project_name = serializers.CharField(source='name', required=True)
    project_description = serializers.CharField(source='description', required=True)
    polygon_path = serializers.JSONField(source='area_polygon', required=True)
    
    class Meta:
        model = ProjectModel
        fields = ['project_name', 'budget', 'project_description', 'start_date', 'end_date', 'polygon_path']
        
        
        
class SectionSerializer(serializers.ModelSerializer):
    
    section_name = serializers.CharField(source='name', required=True)
    project_name = serializers.CharField(source='project', required=True)
    section_description = serializers.CharField(source='description', required=True)
    polygon_path = serializers.JSONField(source='area_polygon', required=True)
    
    class Meta:
        model = SectionModel
        fields = ['section_name', 'project_name', 'section_description', 'polygon_path']
        
      