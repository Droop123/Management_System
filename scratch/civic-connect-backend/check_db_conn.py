import os
import django
from django.db import connection

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

try:
    with connection.cursor() as cursor:
        cursor.execute("SELECT 1")
        print("Database connection successful!")
        print(f"Database Engine: {connection.settings_dict['ENGINE']}")
        print(f"Database Name: {connection.settings_dict['NAME']}")
except Exception as e:
    print(f"Database connection failed: {e}")
