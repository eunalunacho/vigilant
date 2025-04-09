from django.urls import path
from .views import GetTodayStepsView, GetTodayHrtrateView, GetStepSeqView, GetProjRecordView

app_name = "fieldstaff"
urlpatterns = [
    path('steps/', GetTodayStepsView.as_view(), name='steps'),
    path('heartRate/', GetTodayHrtrateView.as_view(), name='heart_rate'),
    path('stepsSequence/', GetStepSeqView.as_view(), name='steps_sequence'),
    path('dailyRecord/', GetProjRecordView.as_view(), name='steps'),
]