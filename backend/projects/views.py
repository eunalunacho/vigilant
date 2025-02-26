from rest_framework import status
from rest_framework.response import Response
from rest_framework.permissions import BasePermission
from rest_framework.views import APIView
from .serializers import ProjectSerializer
from .models import ProjectModel
   
class IsManager(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'manager'


class ListupProjectView(APIView):
    permission_classes = [IsManager]

    def get(self, request):
    
        projects = ProjectModel.objects.all()
        serializer = ProjectSerializer(projects, many=True)
        total_projects = projects.count()

        # 완료된 프로젝트 수
        completed_projects = projects.filter(status='completed').count()

        # 진행 중인 프로젝트 수
        ongoing_projects = projects.filter(status='ongoing').count()

        # 프로젝트 이름과 설명 추출
        project_names = [project['project_name'] for project in serializer.data]
        project_descriptions = [project['project_description'] for project in serializer.data]

        # 응답 데이터 구성
        response_data = {
            "project_name": project_names,
            "project_description": project_descriptions,
            "total_projects": total_projects,
            "completed_projects": completed_projects,
            "ongoing_projects": ongoing_projects
        }

        return Response(response_data, status=status.HTTP_200_OK)


class CreateProjectView(APIView):
    def post(self, request):
        serializer = ProjectSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save() 
            return Response({"message": "프로젝트 등록 성공"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
 