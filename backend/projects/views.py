from rest_framework import status
from rest_framework.response import Response
from rest_framework.permissions import BasePermission
from rest_framework.views import APIView
from .serializers import ProjectSerializer
   
class IsManager(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'manager'


class ListupProjectView(APIView):
    permission_classes = [IsManager]

    def get(self, request):
        
        projects = [{"id": 1, "name": "프로젝트 A"}, {"id": 2, "name": "프로젝트 B"}]
        # 나중에 코드 추가
    
        return Response({"projects": projects}, status=status.HTTP_200_OK)


class CreateProjectView(APIView):
    def post(self, request):
        serializer = ProjectSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save() 
            return Response({"message": "프로젝트 등록 성공"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
 