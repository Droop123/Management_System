import os
import django
import datetime
from decimal import Decimal
import sys

# Helper to handle non-serializable types for printing if needed
def json_serial(obj):
    if isinstance(obj, (datetime.datetime, datetime.date)):
        return obj.isoformat()
    if isinstance(obj, Decimal):
        return str(obj)
    raise TypeError ("Type %s not serializable" % type(obj))

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from accounts.models import User
from complaints.models import Complaint
from donations.models import Donation
from volunteers.models import Activity

def print_entries(model_class, model_name):
    print(f"\n{'='*20} {model_name} {'='*20}")
    queryset = model_class.objects.all().values()
    count = queryset.count()
    print(f"Total Count: {count}")
    
    if count == 0:
        print("No entries found.")
    else:
        for i, entry in enumerate(queryset, 1):
            print(f"\n--- Entry {i} ---")
            for key, value in entry.items():
                print(f"{key}: {value}")



try:
    print_entries(User, "Users (accounts)")
    print_entries(Complaint, "Complaints")
    print_entries(Donation, "Donations")
    print_entries(Activity, "Activities (volunteers)")

except Exception as e:
    print(f"Error occurred: {e}")

