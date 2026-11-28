@echo off
echo ========================================================
echo   NextMinds - Local Testing Launcher (Django + React)
echo ========================================================
echo.
echo [1/2] Starting Django REST Backend on http://localhost:8080 ...
start "NextMinds Backend" cmd /k "cd /d %~dp0backend && .venv\Scripts\python.exe manage.py runserver 127.0.0.1:8080"

timeout /t 2 >nul

echo [2/2] Starting React Vite Frontend on http://localhost:5173 ...
start "NextMinds Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

timeout /t 3 >nul

echo.
echo Opening browser to http://localhost:5173/fa ...
start http://localhost:5173/fa

echo.
echo ========================================================
echo   TESTING ENVIRONMENT READY!
echo   - Website (FA):    http://localhost:5173/fa
echo   - Website (EN):    http://localhost:5173/en
echo   - Django Admin:    http://localhost:8080/nextminds-admin/
echo     Username: admin / Password: admin1234
echo   - REST API Team:   http://localhost:8080/api/v1/team/
echo   - REST API Proj:   http://localhost:8080/api/v1/projects/
echo ========================================================
pause
