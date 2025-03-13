from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import ProjectSerializer, SectionSerializer
from .models import ProjectModel
from users.permissions import IsManager


class GetProjectView(APIView):
    permission_classes = [IsManager]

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
        } # 로드드 안되면 여기 확인 

        return Response(response_data, status=status.HTTP_200_OK)


class CreateProjectView(APIView):
    def post(self, request):
        serializer = ProjectSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(status='ongoing') 
            return Response({"message": "success"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
 
 
class DivideProjectView(APIView):
    def post(self, request):
        serializer = SectionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save() 
            return Response({"message": "success"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    