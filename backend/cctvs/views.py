from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import CctvModelSerializer
from models import CctvModel
from rest_framework.permissions import IsAuthenticated

class GetCctvView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        cctv = CctvModel.objects.all()
        serializer = CctvModelSerializer(cctv, many=True)
        
        cctv_data = [
            {"cctv_name": cctv["cctv_name"], 
             "cctv_url": cctv["cctv_url"], 
             "cctv_location":  cctv["cctv_location"]
             }
            for cctv in serializer.data
        ]

        return Response({
            "cctv_data": cctv_data,
        }, status=status.HTTP_200_OK)


class CreateCctvView(APIView):
    
    def post(self, request):
        serializer = CctvModelSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Success"}, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)