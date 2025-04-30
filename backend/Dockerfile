# pull official base image
FROM python:3.11.7-alpine

# set work directory
WORKDIR /usr/src/app

# set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

RUN apk update
RUN apk add postgresql-dev gcc python3-dev musl-dev zlib-dev jpeg-dev

# COPY ./usr/src/app/

CMD ["gunicorn", "myproject.wsgi:application", "--bind", "0.0.0.0:8000"]

# install dependencies
RUN pip install --upgrade pip
RUN pip install -r requirements.txt
