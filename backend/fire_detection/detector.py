# fire_detection/detector.py
from ultralytics import YOLO
import cv2

class FireDetector:
    def __init__(self, model_path='yolov8n.pt', threshold=0.5):
        self.model = YOLO(model_path)
        self.class_names = ['fire', 'smoke']  # 모델에 맞게 클래스 이름 조정
        self.threshold = threshold  # confidence 임계값
        
    def detect(self, frame):
        results = self.model(frame)
        detections = []
        fire_detected = False
        
        for box in results[0].boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
            conf = float(box.conf[0])
            cls = int(box.cls[0])
            
            if self.class_names[cls] in ['fire', 'smoke'] and conf >= self.threshold:
                detections.append({
                    'label': self.class_names[cls],
                    'confidence': conf,
                    'bbox': [x1, y1, x2-x1, y2-y1]  # x, y, width, height
                })
                fire_detected = True
                
        return detections, fire_detected
