#!/usr/bin/env python3
"""
Test script to verify all required packages and basic functionality
"""

def test_imports():
    """Test if all required packages can be imported"""
    print("🧪 Testing package imports...")
    
    try:
        import sqlite3
        print("✅ sqlite3 - Built-in module")
    except ImportError as e:
        print(f"❌ sqlite3 - {e}")
    
    try:
        import hashlib
        print("✅ hashlib - Built-in module")
    except ImportError as e:
        print(f"❌ hashlib - {e}")
    
    try:
        import pyotp
        print("✅ pyotp - OTP library")
    except ImportError as e:
        print(f"❌ pyotp - {e}")
    
    try:
        import qrcode
        print("✅ qrcode - QR code generation")
    except ImportError as e:
        print(f"❌ qrcode - {e}")
    
    try:
        import requests
        print("✅ requests - HTTP library")
    except ImportError as e:
        print(f"❌ requests - {e}")
    
    try:
        from PIL import Image
        print("✅ PIL/Pillow - Image processing")
    except ImportError as e:
        print(f"❌ PIL/Pillow - {e}")
    
    try:
        import matplotlib.pyplot as plt
        print("✅ matplotlib - Plotting library")
    except ImportError as e:
        print(f"❌ matplotlib - {e}")
    
    print()

def test_basic_functionality():
    """Test basic functionality without external dependencies"""
    print("🔧 Testing basic functionality...")
    
    try:
        # Test SQLite
        import sqlite3
        conn = sqlite3.connect(':memory:')
        cursor = conn.cursor()
        cursor.execute('CREATE TABLE test (id INTEGER, name TEXT)')
        cursor.execute('INSERT INTO test VALUES (1, "test")')
        result = cursor.execute('SELECT * FROM test').fetchone()
        conn.close()
        print("✅ SQLite database operations")
    except Exception as e:
        print(f"❌ SQLite test failed - {e}")
    
    try:
        # Test hashlib
        import hashlib
        test_hash = hashlib.sha256("test".encode()).hexdigest()
        print("✅ Password hashing")
    except Exception as e:
        print(f"❌ Hash test failed - {e}")
    
    try:
        # Test pyotp
        import pyotp
        secret = pyotp.random_base32()
        totp = pyotp.TOTP(secret)
        print("✅ OTP generation")
    except Exception as e:
        print(f"❌ OTP test failed - {e}")
    
    try:
        # Test qrcode
        import qrcode
        qr = qrcode.QRCode()
        qr.add_data("test")
        print("✅ QR code creation")
    except Exception as e:
        print(f"❌ QR code test failed - {e}")
    
    print()

def test_api_connection():
    """Test if the joke API is accessible"""
    print("🌐 Testing API connection...")
    
    try:
        import requests
        response = requests.get("https://api.sapi.dev/joke/ProgrammingType", timeout=5)
        if response.status_code == 200:
            print("✅ Joke API is accessible")
        else:
            print(f"⚠️ Joke API returned status code: {response.status_code}")
    except Exception as e:
        print(f"❌ API connection failed - {e}")
        print("   This is normal if you're offline or the API is down")
    
    print()

def main():
    """Run all tests"""
    print("🎯 Python Scripting Activity - System Test")
    print("=" * 50)
    
    test_imports()
    test_basic_functionality()
    test_api_connection()
    
    print("📋 Test Summary:")
    print("If you see ✅ for all tests, your system is ready!")
    print("If you see ❌ for any tests, install missing packages:")
    print("pip install -r requirements.txt")
    print()
    print("🚀 Ready to run the main activity script!")

if __name__ == "__main__":
    main()

