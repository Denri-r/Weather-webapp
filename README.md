# Python Scripting Activity: Login OTP SQLite QRCode API

This project implements a complete user authentication system that fulfills all requirements for the Python Scripting Activity. The system includes SQLite database management, Google Authenticator integration, joke API calls, and QR code generation.

## 🎯 Activity Objectives

Complete all 8 steps as outlined in the assignment:

1. ✅ **Create SQLite table** - Store user details in database
2. ✅ **Register user** - Username, password, and email registration
3. ✅ **Scan QR code for registration** - Google Authenticator integration
4. ✅ **Login with OTP** - Two-factor authentication using OTP codes
5. ✅ **Call joke API** - Fetch random jokes from external API
6. ✅ **Generate QR code from joke** - Create QR codes from joke text
7. ✅ **Download notebook** - Ready for Jupyter notebook export
8. ⏳ **Submit** - Upload to LMS with screenshots

## 🚀 Quick Start

### Prerequisites

-   Python 3.7 or higher
-   Google Authenticator app on your mobile device
-   Internet connection for joke API calls

### Installation

1. **Clone or download this project**
2. **Install required packages:**

    ```bash
    pip install -r requirements.txt
    ```

    Or install manually:

    ```bash
    pip install pyotp qrcode[pil] requests pillow matplotlib
    ```

3. **Run the script:**
    ```bash
    python LoginOTPSQLite_QRCode_API.py
    ```

## 📱 How to Use

### Step 1: Database Creation

The script automatically creates a SQLite database (`users.db`) with two tables:

-   `users` - Stores user credentials and OTP secrets
-   `login_logs` - Tracks login attempts

### Step 2: User Registration

```python
# The script automatically registers a test user
Username: testuser
Password: password123
Email: test@example.com
```

### Step 3: QR Code Generation

-   QR codes are automatically generated for Google Authenticator
-   Save as PNG files in your project directory
-   Scan with Google Authenticator app on your mobile device

### Step 4: OTP Authentication

-   Get 6-digit OTP codes from Google Authenticator
-   Use for login verification
-   Codes refresh every 30 seconds

### Step 5: Joke API Integration

-   Fetches random programming jokes from `api.sapi.dev`
-   Includes fallback jokes if API is unavailable
-   Displays jokes in console output

### Step 6: Joke QR Code Generation

-   Creates QR codes from joke text
-   Saves as PNG files
-   Can be scanned to read the joke

## 🔧 System Features

### Security Features

-   **Password Hashing**: SHA-256 encryption for stored passwords
-   **OTP Verification**: Time-based one-time passwords
-   **SQL Injection Protection**: Parameterized queries
-   **Login Logging**: Track all authentication attempts

### Database Features

-   **User Management**: CRUD operations for user accounts
-   **Activity Logging**: Monitor login success/failure
-   **Data Integrity**: Foreign key constraints and unique constraints

### API Integration

-   **Joke API**: Fetch random programming jokes
-   **Error Handling**: Graceful fallbacks for API failures
-   **Rate Limiting**: Timeout protection for external calls

### QR Code Features

-   **OTP Setup**: QR codes for Google Authenticator
-   **Joke Sharing**: QR codes containing joke text
-   **High Quality**: Configurable size and error correction

## 📋 Complete Workflow Example

```python
# 1. Run the script
python LoginOTPSQLite_QRCode_API.py

# 2. Script automatically:
#    - Creates database and tables
#    - Registers test user
#    - Generates OTP QR code
#    - Fetches random joke
#    - Creates joke QR code
#    - Shows database information

# 3. Manual steps:
#    - Scan QR code with Google Authenticator
#    - Test login with OTP code
#    - Verify all functionality works
```

## 🎭 Testing the System

### Test User Credentials

```
Username: testuser
Password: password123
Email: test@example.com
```

### Test Login Process

1. Run the script to register the test user
2. Scan the generated QR code with Google Authenticator
3. Get the 6-digit OTP code from the app
4. Test login functionality (uncomment the login line in the script)

### Expected Output

-   Database creation confirmation
-   User registration success
-   QR code generation and saving
-   Joke API response
-   Joke QR code creation
-   Database information display

## 📸 Screenshots to Capture

For your LMS submission, capture screenshots of:

1. **Database Creation**: Tables created successfully
2. **User Registration**: User registered with OTP secret
3. **QR Code Generation**: OTP QR code displayed
4. **Joke API Response**: Random joke fetched
5. **Joke QR Code**: QR code generated from joke
6. **Database Information**: Users and login logs displayed
7. **Complete Demo**: All steps running successfully

## 🔍 Troubleshooting

### Common Issues

**Package Installation Errors:**

```bash
# Try upgrading pip first
python -m pip install --upgrade pip

# Install packages individually
pip install pyotp
pip install qrcode[pil]
pip install requests
pip install pillow
pip install matplotlib
```

**Database Errors:**

-   Ensure you have write permissions in the project directory
-   Check if `users.db` file is created successfully

**QR Code Display Issues:**

-   Ensure matplotlib is properly installed
-   Check if PIL/Pillow is working correctly

**API Connection Issues:**

-   Verify internet connection
-   Check if the joke API is accessible
-   The script includes fallback jokes for offline use

### Error Messages

-   **"Missing package"**: Install required packages using pip
-   **"Database locked"**: Close any other applications using the database
-   **"Permission denied"**: Check file/directory permissions
-   **"API timeout"**: Check internet connection and try again

## 📚 Learning Objectives

This activity demonstrates:

-   **Database Design**: SQLite table creation and management
-   **Security**: Password hashing and two-factor authentication
-   **API Integration**: External service communication
-   **QR Code Generation**: Data encoding and visualization
-   **Error Handling**: Graceful failure management
-   **User Experience**: Clear instructions and feedback

## 🎓 Submission Requirements

1. **Jupyter Notebook File** (`.ipynb`)

    - Download the Python script as a Jupyter notebook
    - Ensure all cells run without errors
    - Include clear markdown documentation

2. **Screenshots**

    - Database creation output
    - User registration success
    - QR code generation
    - Joke API response
    - Complete system demonstration

3. **Documentation**
    - README file explaining the system
    - Code comments and explanations
    - User instructions and workflow

## 🚀 Advanced Features

### Customization Options

-   Modify joke API endpoints
-   Change QR code styling and colors
-   Add additional user fields
-   Implement password complexity requirements
-   Add session management

### Extensions

-   Web interface using Flask/Django
-   Mobile app integration
-   Additional authentication methods
-   User profile management
-   Advanced logging and analytics

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all packages are installed correctly
3. Ensure Python version compatibility
4. Check file permissions and directory access
5. Review error messages for specific guidance

## 🎉 Success Criteria

You've successfully completed the activity when:

-   ✅ Database and tables are created
-   ✅ User registration works
-   ✅ QR codes are generated and saved
-   ✅ Google Authenticator integration functions
-   ✅ Joke API calls succeed
-   ✅ Joke QR codes are created
-   ✅ All features work as expected
-   ✅ Screenshots are captured
-   ✅ Notebook is ready for submission

**Happy coding! 🚀**
