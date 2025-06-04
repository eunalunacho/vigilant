# pull official base image
FROM python:3.11.7-alpine

# set work directory
WORKDIR /usr/src/app

# .pyc 파일 생성 x
ENV PYTHONDONTWRITEBYTECODE 1
# 로그 바로 출력
ENV PYTHONUNBUFFERED 1

RUN apk update && apk add --no-cache \
    build-base \
    postgresql-dev \
    python3-dev \
    musl-dev \
    zlib-dev \
    jpeg-dev \
    curl \
    tzdata

# install dependencies
RUN pip install --upgrade pip
COPY requirements.txt .
RUN pip install -r requirements.txt

# run
EXPOSE 8000
COPY . .

# 배포
#

# 정적 파일 수집
RUN mkdir -p /usr/src/app/staticfiles  
RUN python manage.py collectstatic --noinput  

