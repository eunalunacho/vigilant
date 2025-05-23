FROM nginx:1.25-alpine

# 설정 파일 문법 검증 추가
RUN nginx -t

# Nginx 설정 파일 복사
COPY /conf.d/default.conf /etc/nginx/conf.d/default.conf

# self-signed 인증서 파일 복사
COPY certs/ /etc/ssl/certs/

EXPOSE 80 443