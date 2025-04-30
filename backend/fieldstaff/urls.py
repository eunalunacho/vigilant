from django.urls import path
from .views import GetStepSeqView, GetProjRecordView

app_name = "fieldstaff"
urlpatterns = [
    path('stepsSequence/', GetStepSeqView.as_view(), name='steps_sequence'),
    path('dailyRecord/', GetProjRecordView.as_view(), name='steps'),
]