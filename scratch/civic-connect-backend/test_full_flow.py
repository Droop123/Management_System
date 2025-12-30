import urllib.request
import urllib.parse
import json
import uuid
import mimetypes

BASE_URL = "http://localhost:8000/api"

def run_test():
    print("--- Starting Full Backend Flow Test ---")
    
    # 1. Register
    username = f"testuser_{uuid.uuid4().hex[:8]}"
    email = f"{username}@example.com"
    password = "SafePassword123!"
    
    print(f"\n1. Registering user: {username}")
    reg_data = {
        "username": username,
        "email": email,
        "password": password,
        "role": "USER"
    }
    
    try:
        req = urllib.request.Request(
            f"{BASE_URL}/auth/register/",
            data=json.dumps(reg_data).encode('utf-8'),
            headers={'Content-Type': 'application/json'},
            method='POST'
        )
        with urllib.request.urlopen(req) as response:
            print(f"   Success! Status: {response.getcode()}")
            print(f"   Response: {response.read().decode('utf-8')}")
    except urllib.error.HTTPError as e:
        print(f"   FAILED: {e.code} - {e.read().decode('utf-8')}")
        return

    # 2. Login
    print(f"\n2. Logging in...")
    login_data = {
        "username": username,
        "password": password
    }
    
    access_token = None
    try:
        req = urllib.request.Request(
            f"{BASE_URL}/auth/login/",
            data=json.dumps(login_data).encode('utf-8'),
            headers={'Content-Type': 'application/json'},
            method='POST'
        )
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode('utf-8'))
            access_token = data['access']
            print(f"   Success! Got Access Token.")
    except urllib.error.HTTPError as e:
        print(f"   FAILED: {e.code} - {e.read().decode('utf-8')}")
        return

    # 3. Get Profile
    print(f"\n3. Getting Profile...")
    try:
        req = urllib.request.Request(
            f"{BASE_URL}/auth/profile/",
            headers={'Authorization': f'Bearer {access_token}'},
            method='GET'
        )
        with urllib.request.urlopen(req) as response:
            print(f"   Success! Status: {response.getcode()}")
            print(f"   User: {response.read().decode('utf-8')}")
    except urllib.error.HTTPError as e:
        print(f"   FAILED: {e.code} - {e.read().decode('utf-8')}")
        return

    # 4. Create Complaint
    print(f"\n4. Creating Complaint (No Image)...")
    complaint_data = {
        "title": "Test Complaint",
        "description": "Fix the road",
        "category": "INFRASTRUCTURE",
        "location": "Main St"
    }
    
    # Simple multipart/form-data simulation
    boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW'
    lines = []
    for key, value in complaint_data.items():
        lines.append(f'--{boundary}')
        lines.append(f'Content-Disposition: form-data; name="{key}"')
        lines.append('')
        lines.append(value)
    lines.append(f'--{boundary}--')
    lines.append('')
    body = '\r\n'.join(lines).encode('utf-8')

    try:
        req = urllib.request.Request(
            f"{BASE_URL}/complaints/",
            data=body,
            headers={
                'Authorization': f'Bearer {access_token}',
                'Content-Type': f'multipart/form-data; boundary={boundary}'
            },
            method='POST'
        )
        with urllib.request.urlopen(req) as response:
             print(f"   Success! Status: {response.getcode()}")
             print(f"   Complaint: {response.read().decode('utf-8')}")
    except urllib.error.HTTPError as e:
        print(f"   FAILED: {e.code} - {e.read().decode('utf-8')}")

    print("\n--- Test Complete ---")

if __name__ == "__main__":
    run_test()
