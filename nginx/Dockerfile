# React 앱 빌드
FROM node:20-alpine as build

WORKDIR /app

# 패키지 설치
COPY frontend/package.json frontend/yarn.lock ./
RUN yarn install --frozen-lockfile

# 앱 복사 및 빌드
COPY frontend/ .
RUN yarn build


# Nginx 빌드 및 정적 파일 복사
FROM nginx:1.25-alpine

# Nginx 설정 복사
COPY nginx/conf.d/default.conf /etc/nginx/conf.d/
# self-signed 인증서 복사 
COPY nginx/certs/ /etc/ssl/certs/

# React 빌드 파일 복사
COPY --from=build /app/build /usr/share/nginx/html

# 포트 열기
EXPOSE 80 443