from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import SessionAuthentication
from users.permissions import IsManager
# from .serializers import ProjectSerializer, SectionSerializer
from .models import FieldStaffModel, FieldStaffDailyStats
from projects.models import ProjectModel
from accidents.models import AccidentModel
from datetime import timedelta, date

class GetTodayStepsView(APIView):
    # permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        try:
            fieldstaff = FieldStaffModel.objects.get(user=user)
        except FieldStaffModel.DoesNotExist:
            return Response({"error": "Field staff profile not found."}, status=status.HTTP_404_NOT_FOUND)

        return Response({
            "steps": fieldstaff.today_steps
        }, status=status.HTTP_200_OK)
        
        
        
class GetTodayHrtrateView(APIView):
    # permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        try:
            fieldstaff = FieldStaffModel.objects.get(user=user)
        except FieldStaffModel.DoesNotExist:
            return Response({"error": "Field staff profile not found."}, status=status.HTTP_404_NOT_FOUND)

        return Response({
            "heart_rate": fieldstaff.today_avg_heart_rate
        }, status=status.HTTP_200_OK)
            
    
    
class GetStepSeqView(APIView):
    # permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        try:
            fieldstaff = FieldStaffModel.objects.get(user=user)
        except FieldStaffModel.DoesNotExist:
            return Response({"error": "Field staff profile not found."}, status=status.HTTP_404_NOT_FOUND)

        end_date = date.today()
        start_date = end_date - timedelta(days=9)

        # 걸음 수 
        stats_qs = FieldStaffDailyStats.objects.filter(
            fieldstaff=fieldstaff,
            date__range=(start_date, end_date)
        ).order_by('date')

        step_sequence = [
            {
                "date": stat.date.strftime("%Y-%m-%d"),
                "steps": stat.total_steps
            }
            for stat in stats_qs
        ]

        return Response(step_sequence, status=status.HTTP_200_OK)
    
    
    
class GetProjRecordView(APIView):

    # permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        project_name = request.GET.get('project_name')
        if not project_name:
            return Response({"error": "project_name is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            project = ProjectModel.objects.get(project_name=project_name)
        except ProjectModel.DoesNotExist:
            return Response({"error": "Project not found."}, status=status.HTTP_404_NOT_FOUND)

        fieldstaffs = FieldStaffModel.objects.filter(projects=project)
        if not fieldstaffs.exists():
            return Response({"error": "No fieldstaffs associated with the project."}, status=status.HTTP_404_NOT_FOUND)

        end_date = date.today()
        start_date = end_date - timedelta(days=9)


        activity_by_date = {
            (start_date + timedelta(days=i)).strftime("%Y-%m-%d"): 0 for i in range(10)
        }
        accident_by_date = {
            (start_date + timedelta(days=i)).strftime("%Y-%m-%d"): 0 for i in range(10)
        }
        fall_count = 0
        fire_count = 0
        
        for staff in fieldstaffs:
            # 걸음 수 
            stats_qs = FieldStaffDailyStats.objects.filter(
                fieldstaff=staff,
                date__range=(start_date, end_date)
            )

            for stat in stats_qs:
                key = stat.date.strftime("%Y-%m-%d")
                activity_by_date[key] += stat.total_steps

            # 사고 횟수
            accidents = AccidentModel.objects.filter(
                fieldstaff=staff,
                project=project,
                occurred_date__range=(start_date, end_date)
            )

            # 사고 유형 
            for accident in accidents:
                date_key = accident.occurred_date.strftime("%Y-%m-%d")
                accident_by_date[date_key] += 1

                if accident.accident_type == 'fall':
                    fall_count += 1
                elif accident.accident_type == 'fire':
                    fire_count += 1

        activity_trend = [
            {"date": d, "steps": steps}
            for d, steps in sorted(activity_by_date.items())
        ]

        accident_trend = [
            {"date": d, "accidents": count}
            for d, count in sorted(accident_by_date.items())
        ]
        
        return Response({
            "activity_trend": activity_trend,
            "accident_trend": accident_trend,
            "accident_count": {
                "fall_count": fall_count,
                "fire_count": fire_count
            }
        }, status=status.HTTP_200_OK)