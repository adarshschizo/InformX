"""
Comprehensive API testing script for InformX
Tests all endpoints and functionality
"""
import requests
import json
from datetime import datetime

BASE_URL = "http://localhost:8000"

# Colors for terminal output
class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    END = '\033[0m'

def print_test(name, passed, details=""):
    """Print test result"""
    status = f"{Colors.GREEN}✓ PASSED{Colors.END}" if passed else f"{Colors.RED}✗ FAILED{Colors.END}"
    print(f"{status} - {name}")
    if details:
        print(f"  {Colors.YELLOW}{details}{Colors.END}")

def test_health_check():
    """Test health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        passed = response.status_code == 200 and response.json().get("status") == "ok"
        print_test("Health Check", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Health Check", False, str(e))
        return False

def test_user_registration():
    """Test user registration"""
    try:
        test_user = {
            "name": "Test User",
            "email": f"test_{datetime.now().timestamp()}@example.com",
            "password": "TestPassword123!"
        }
        response = requests.post(f"{BASE_URL}/api/auth/register", json=test_user)
        passed = response.status_code == 200 and "access_token" in response.json()
        token = response.json().get("access_token") if passed else None
        print_test("User Registration", passed, f"Status: {response.status_code}")
        return passed, token, test_user
    except Exception as e:
        print_test("User Registration", False, str(e))
        return False, None, None

def test_user_login(email, password):
    """Test user login"""
    try:
        response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": email, "password": password}
        )
        passed = response.status_code == 200 and "access_token" in response.json()
        print_test("User Login", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("User Login", False, str(e))
        return False

def test_get_current_user(token):
    """Test get current user endpoint"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/users/me", headers=headers)
        passed = response.status_code == 200 and "email" in response.json()
        print_test("Get Current User", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Get Current User", False, str(e))
        return False

def test_prediction_baseline(token=None):
    """Test prediction with baseline model"""
    try:
        article = {
            "title": "Test Article",
            "text": "This is a test article for fake news detection. It contains various words and statements.",
            "model": "baseline"
        }
        headers = {"Authorization": f"Bearer {token}"} if token else {}
        response = requests.post(f"{BASE_URL}/api/predict", json=article, headers=headers)
        passed = response.status_code == 200 and "prediction" in response.json()
        details = f"Prediction: {response.json().get('prediction')}, Confidence: {response.json().get('confidence')}" if passed else f"Status: {response.status_code}"
        print_test("Prediction (Baseline)", passed, details)
        return passed
    except Exception as e:
        print_test("Prediction (Baseline)", False, str(e))
        return False

def test_prediction_transformer(token=None):
    """Test prediction with transformer model"""
    try:
        article = {
            "title": "Test Article",
            "text": "This is a test article for fake news detection. It contains various words and statements.",
            "model": "transformer"
        }
        headers = {"Authorization": f"Bearer {token}"} if token else {}
        response = requests.post(f"{BASE_URL}/api/predict", json=article, headers=headers)
        passed = response.status_code == 200 and "prediction" in response.json()
        details = f"Prediction: {response.json().get('prediction')}, Confidence: {response.json().get('confidence')}" if passed else f"Status: {response.status_code}"
        print_test("Prediction (Transformer)", passed, details)
        return passed
    except Exception as e:
        print_test("Prediction (Transformer)", False, str(e))
        return False

def test_get_history(token):
    """Test get history endpoint"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/history", headers=headers)
        passed = response.status_code == 200 and "total" in response.json()
        details = f"Total analyses: {response.json().get('total')}" if passed else f"Status: {response.status_code}"
        print_test("Get History", passed, details)
        return passed, response.json().get("analyses", [])
    except Exception as e:
        print_test("Get History", False, str(e))
        return False, []

def test_delete_analysis(token, analysis_id):
    """Test delete specific analysis"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.delete(f"{BASE_URL}/api/history/{analysis_id}", headers=headers)
        passed = response.status_code == 204
        print_test("Delete Analysis", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Delete Analysis", False, str(e))
        return False

def test_export_json(token):
    """Test export history as JSON"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/export/json", headers=headers)
        passed = response.status_code == 200 and isinstance(response.json(), list)
        print_test("Export JSON", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Export JSON", False, str(e))
        return False

def test_export_pdf(token):
    """Test export history as PDF"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/export/pdf", headers=headers)
        passed = response.status_code == 200 and response.headers.get('content-type') == 'application/pdf'
        print_test("Export PDF", passed, f"Status: {response.status_code}")
        return passed
    except Exception as e:
        print_test("Export PDF", False, str(e))
        return False

def main():
    """Run all tests"""
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}InformX API Testing Suite{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}\n")
    
    total_tests = 0
    passed_tests = 0
    
    # Test 1: Health Check
    total_tests += 1
    if test_health_check():
        passed_tests += 1
    
    print()
    
    # Test 2: User Registration
    total_tests += 1
    reg_success, token, test_user = test_user_registration()
    if reg_success:
        passed_tests += 1
    
    if not token:
        print(f"\n{Colors.RED}Cannot continue testing without valid token{Colors.END}\n")
        return
    
    # Test 3: User Login
    total_tests += 1
    if test_user_login(test_user["email"], test_user["password"]):
        passed_tests += 1
    
    # Test 4: Get Current User
    total_tests += 1
    if test_get_current_user(token):
        passed_tests += 1
    
    print()
    
    # Test 5: Prediction without auth
    total_tests += 1
    if test_prediction_baseline():
        passed_tests += 1
    
    # Test 6: Prediction with auth (baseline)
    total_tests += 1
    if test_prediction_baseline(token):
        passed_tests += 1
    
    # Test 7: Prediction with auth (transformer)
    total_tests += 1
    if test_prediction_transformer(token):
        passed_tests += 1
    
    print()
    
    # Test 8: Get History
    total_tests += 1
    history_success, analyses = test_get_history(token)
    if history_success:
        passed_tests += 1
    
    # Test 9: Delete Analysis (if any exists)
    if analyses:
        total_tests += 1
        if test_delete_analysis(token, analyses[0]["id"]):
            passed_tests += 1
    
    print()
    
    # Test 10: Export JSON
    total_tests += 1
    if test_export_json(token):
        passed_tests += 1
    
    # Test 11: Export PDF
    total_tests += 1
    if test_export_pdf(token):
        passed_tests += 1
    
    # Summary
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}Test Summary{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"Total Tests: {total_tests}")
    print(f"{Colors.GREEN}Passed: {passed_tests}{Colors.END}")
    print(f"{Colors.RED}Failed: {total_tests - passed_tests}{Colors.END}")
    print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}\n")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print(f"\n{Colors.YELLOW}Testing interrupted by user{Colors.END}\n")
    except Exception as e:
        print(f"\n{Colors.RED}Testing failed with error: {e}{Colors.END}\n")
