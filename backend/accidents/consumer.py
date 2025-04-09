# from kafka import KafkaConsumer
# from producer import KAFKA_TOPIC, KAFKA_BROKER
# import json
# import redis
# import requests


# consumer = KafkaConsumer(
#     KAFKA_TOPIC,
#     bootstrap_servers=KAFKA_BROKER,
#     key_deserializer=lambda y: y.decode("utf-8") if y else None,
#     value_deserializer=lambda z: json.loads(z.decode("utf-8"))
# )

# # Redis 설정 (React로 WebSocket을 통해 알림 전송)
# redis_client = redis.Redis(host="localhost", port=6379, db=0)

# # Django 서버 URL (사고 발생 시 DB 저장)
# DJANGO_API_URL = "http://localhost:8000/api/accidents/"

# def analyze_data(data):
#     """ 위험 여부를 판단하는 로직 (예제: 심박수 150 이상이면 위험) """
#     if data["heart_rate"] > 150:
#         return True
#     return False

# for message in consumer:
#     sensor_data = message.value
#     print(f"Received data: {sensor_data}")

#     if analyze_data(sensor_data):
#         alert_message = {"alert": "긴급 상황 발생!", "worker_id": sensor_data["worker_id"]}
        
#         # WebSocket을 사용하는 React에 알림 전송 (Redis Publish)
#         redis_client.publish("alerts", json.dumps(alert_message))
#         print("긴급 알림 전송")

#         # Django 서버로 사고 발생 데이터 저장 요청
#         incident_data = {
#             "worker_id": sensor_data["worker_id"],
#             "heart_rate": sensor_data["heart_rate"],
#             "status": "danger",
#         }
#         requests.post(DJANGO_API_URL, json=incident_data)
#         print("사고 발생 데이터 저장 완료")