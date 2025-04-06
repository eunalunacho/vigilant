from kafka import KafkaProducer
import json

KAFKA_BROKER = 'localhost:9092'
KAFKA_TOPIC = "sensor_data"

producer = KafkaProducer(
    bootstrap_servers=KAFKA_BROKER, # 기본 kafka 포트
    value_serializer=lambda x: json.dumps(x).encode("utf-8"), # JSON 형식으로 변환 후 UTF-8로 인코딩
    retries=3
)