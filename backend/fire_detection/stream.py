# fire_detection/stream.py
import cv2
import threading

class MjpegStreamer:
    def __init__(self, url):
        self.url = url
        self.cap = cv2.VideoCapture(url)
        self.latest_frame = None
        self.running = False
        
    def start(self):
        self.running = True
        thread = threading.Thread(target=self._update_frame)
        thread.daemon = True
        thread.start()
        
    def _update_frame(self):
        while self.running:
            ret, frame = self.cap.read()
            if ret:
                self.latest_frame = frame
                
    def get_current_frame(self):
        return self.latest_frame.copy() if self.latest_frame is not None else None

# 전역 인스턴스 생성
streamer = MjpegStreamer("http://192.168.45.53/mjpeg/1") # 실제 IP로 변경 필요 