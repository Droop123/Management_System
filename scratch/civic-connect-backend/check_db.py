import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from accounts.models import User

try:
    count = User.objects.count()
    print(f"Database connection successful. User count: {count}")
    if count == 0:
        print("No users found. Creating a test admin user...")
        User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
        print("Test admin user created (admin/admin123).")
    else:
        print("Users exist in the database.")
except Exception as e:
    print(f"Database error: {e}")
