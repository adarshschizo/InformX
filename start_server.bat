@echo off
echo ============================================
echo Starting InformX Server
echo ============================================
echo.

"C:/Program Files/Python312/python.exe" -m uvicorn src.inference.api:app --host 127.0.0.1 --port 8001

pause
