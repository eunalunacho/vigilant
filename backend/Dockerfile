# pull official base image
FROM python:3.11.7-alpine

# set work directory
WORKDIR /usr/src/app

# set environment
# .pyc 파일 생성 x
ENV PYTHONDONTWRITEBYTECODE 1
# 로그 바로 출력
ENV PYTHONUNBUFFERED 1
RUN apk update & apk add postgresql-dev gcc python3-dev musl-dev zlib-dev jpeg-dev tzdata

# install dependencies
RUN pip install --upgrade pip
COPY requirements.txt .
RUN pip install -r requirements.txt

# run
EXPOSE 8000
COPY . .

# 배포
# RUN python manage.py collectstatic --noinput
