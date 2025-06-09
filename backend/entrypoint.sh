#!/bin/sh

echo "Waiting for PostgreSQL to be ready..."

# 간단한 DB 연결 대기 (필요에 따라 조정 가능)
sleep 10

echo "Making migrations..."
python manage.py makemigrations --noinput

echo "Applying migrations..."
python manage.py migrate --noinput

echo "Collecting static files..."
python manage.py collectstatic --noinput

echo "Starting Daphne server..."
exec daphne backend.asgi:application --bind 0.0.0.0 --port 8000