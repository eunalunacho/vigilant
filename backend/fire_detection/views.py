# fire_detection/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from .stream import MjpegStreamer
from .detector import FireDetector
import cv2
from .stream import streamer
from .models import FireEventModel
from accidents.consumers import AlertConsumer
import asyncio

detector = FireDetector(threshold=0.5)

class FireDetectionView(APIView):
    def get(self, request):
        frame = streamer.get_current_frame()
        if frame is None:
            return Response({'error': 'Stream not available'}, status=503)
            
        detections, is_fire_detected = detector.detect(frame)

        if is_fire_detected:
            FireEventModel.objects.create(
                label='fire',
                confidence=max(d['confidence'] for d in detections),
                bbox=detections[0]['bbox']
            )
                    
            # WebSocket 알림
            async def send_alert():
                alert_consumer = AlertConsumer()
                await alert_consumer.notify_warning(
                    alert_type='fire',
                    location={'lat': 0.0, 'lon': 0.0}
                )
                    
            try:
                loop = asyncio.get_running_loop()
                loop.create_task(send_alert())
            except RuntimeError:
                asyncio.run(send_alert())
        
        
        return Response({
            'detections': detections,
            'frame_size': frame.shape[:2]
        })
