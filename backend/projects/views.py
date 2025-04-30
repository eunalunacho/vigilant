from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import ProjectSerializer, SectionSerializer
from .models import ProjectModel, SectionModel
from users.permissions import IsManager


class GetProjectView(APIView):
    # permission_classes = [IsManager]

    def get(self, request):
        projects = ProjectModel.objects.all()
        serializer = ProjectSerializer(projects, many=True)
        
        total_projects = projects.count()
        completed_projects = projects.filter(status='completed').count()
        ongoing_projects = projects.filter(status='ongoing').count()

        project_list = [
            {"project_name": project["project_name"], "project_description": project["project_description"]}
            for project in serializer.data
        ]
        
        response_data = {
            "projects": project_list,
            "total_projects": total_projects,
            "completed_projects": completed_projects,
            "ongoing_projects": ongoing_projects
        } # 로드 안되면 여기 확인 

        return Response(response_data, status=status.HTTP_200_OK)


class CreateProjectView(APIView):
    # permission_classes = [IsManager] 
    
    def post(self, request):
        serializer = ProjectSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save() 
            return Response({"message": "success"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
 
class DivideProjectView(APIView):
    # permission_classes = [IsManager]
    
    def post(self, request):
        serializer = SectionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save() 
            return Response({"message": "success"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class GetPolygonView(APIView):
    # permission_classes = [IsManager]

    def get(self, request):
        project_name = request.GET.get('project_name')

        if not project_name:
            return Response({"error": "project_name is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            project = ProjectModel.objects.get(project_name=project_name)
        except ProjectModel.DoesNotExist:
            return Response({"error": "Project not found"}, status=status.HTTP_404_NOT_FOUND)


        sections = SectionModel.objects.filter(project_name=project_name)
        section_data = [
            {
                "section_name": section.project_name,  
                "polygon_path": section.area_polygon
            }
            for section in sections
        ]

        return Response({
            "project_name" : project_name,
            "project_polygon": project.area_polygon,
            "section_polygons": section_data
        }, status=status.HTTP_200_OK)