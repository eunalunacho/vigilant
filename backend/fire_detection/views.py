# fire_detection/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from .stream import MjpegStreamer
from .detector import FireDetector
import cv2

streamer = MjpegStreamer("http://192.168.45.53/mjpeg/1")
detector = FireDetector()

class FireDetectionView(APIView):
    def get(self, request):
        frame = streamer.get_current_frame()
        if frame is None:
            return Response({'error': 'Stream not available'}, status=503)
            
        detections = detector.detect(frame)
        return Response({
            'detections': detections,
            'frame_size': frame.shape[:2]
        })
