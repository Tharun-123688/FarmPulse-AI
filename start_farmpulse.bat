@echo off
setlocal EnableExtensions

title FarmPulse AI - One-Click Launcher
set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"

echo ============================================================
echo   FarmPulse AI - Starting All Local Services
echo   Project Folder: "%ROOT%"
echo ============================================================
echo.

REM --- 1. Pre-flight dependency & path checks ---
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js was not found in your system PATH.
    echo Please install Node.js LTS from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm was not found in your system PATH.
    echo Please reinstall Node.js LTS and try again.
    pause
    exit /b 1
)

if not exist "%ROOT%\ai-service\.venv\Scripts\python.exe" (
    echo [ERROR] Python virtual environment not found:
    echo         "%ROOT%\ai-service\.venv\Scripts\python.exe"
    pause
    exit /b 1
)

if not exist "%ROOT%\ai-service\app.py" (
    echo [ERROR] FastAPI entry file not found: "%ROOT%\ai-service\app.py"
    pause
    exit /b 1
)

if not exist "%ROOT%\backend\package.json" (
    echo [ERROR] Backend package.json not found: "%ROOT%\backend\package.json"
    pause
    exit /b 1
)

if not exist "%ROOT%\backend\node_modules" (
    echo [ERROR] Backend dependencies missing. Run "npm install" inside "%ROOT%\backend" first.
    pause
    exit /b 1
)

if not exist "%ROOT%\frontend\package.json" (
    echo [ERROR] Frontend package.json not found: "%ROOT%\frontend\package.json"
    pause
    exit /b 1
)

if not exist "%ROOT%\frontend\node_modules" (
    echo [ERROR] Frontend dependencies missing. Run "npm install" inside "%ROOT%\frontend" first.
    pause
    exit /b 1
)

REM --- 2. Check if ports 8000, 5000, or 5173 are already in use ---
set "PORT_CONFLICT=0"
for %%P in (8000 5000 5173) do (
    netstat -ano | findstr /R /C:":%%P .*LISTENING" >nul 2>&1
    if not errorlevel 1 (
        echo [WARNING] Port %%P already has a running process. If a service fails below, close existing FarmPulse windows first.
        set "PORT_CONFLICT=1"
    )
)
if "%PORT_CONFLICT%"=="1" echo.

REM --- 3. Launch all 3 services in dedicated terminal windows ---
echo [1/3] Starting FastAPI AI Service on http://127.0.0.1:8000 ...
start "FarmPulse AI - FastAPI AI Service (Port 8000)" /D "%ROOT%\ai-service" cmd /k ".venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port 8000 || (echo. & echo [ERROR] FastAPI AI Service failed to start on port 8000. Check the messages above. & pause)"

echo [2/3] Starting Node Backend on http://localhost:5000 ...
start "FarmPulse AI - Node Backend (Port 5000)" /D "%ROOT%\backend" cmd /k "call npm.cmd run dev || (echo. & echo [ERROR] Node Backend failed to start on port 5000. Make sure MongoDB is running and check the messages above. & pause)"

echo [3/3] Starting React Frontend on http://localhost:5173 ...
start "FarmPulse AI - React Frontend (Port 5173)" /D "%ROOT%\frontend" cmd /k "call npm.cmd run dev || (echo. & echo [ERROR] React Frontend failed to start on port 5173. Check the messages above. & pause)"

echo.
echo Waiting up to 25 seconds for services to respond...
powershell -NoProfile -Command "$checks = @(@{Name='FastAPI AI Service (8000)'; Url='http://127.0.0.1:8000/health'}, @{Name='Node Backend (5000)'; Url='http://127.0.0.1:5000/api/health'}, @{Name='React Frontend (5173)'; Url='http://127.0.0.1:5173/'}); $ready = @{}; for ($i = 0; $i -lt 25; $i++) { foreach ($c in $checks) { if (-not $ready[$c.Name]) { try { $r = Invoke-WebRequest -Uri $c.Url -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { $ready[$c.Name] = $true } } catch {} } } if ($ready.Count -eq 3) { break } Start-Sleep -Seconds 1 } $failed = 0; foreach ($c in $checks) { if ($ready[$c.Name]) { Write-Host ('[OK]      ' + $c.Name + ' is running.') -ForegroundColor Green } else { Write-Host ('[FAILED]  ' + $c.Name + ' did not respond yet. Check its terminal window.') -ForegroundColor Red; $failed = 1 } } exit $failed"

set "HEALTH_STATUS=%ERRORLEVEL%"
echo.

if "%HEALTH_STATUS%"=="0" (
    echo All three FarmPulse AI services are up! Opening http://localhost:5173 ...
    start "" "http://localhost:5173"
) else (
    echo [WARNING] One or more services did not respond within 25 seconds.
    echo Please check the open FarmPulse AI terminal windows for exact error details.
    echo Checking if React Frontend is reachable at http://localhost:5173 ...
    powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://127.0.0.1:5173/' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
    if not errorlevel 1 (
        echo Opening http://localhost:5173 in your browser...
        start "" "http://localhost:5173"
    ) else (
        echo [ERROR] Frontend is not reachable at http://localhost:5173 yet. Browser was not opened.
    )
)

echo.
echo ============================================================
echo   Startup Summary:
echo     - Frontend URL : http://localhost:5173
echo     - Backend API  : http://localhost:5000/api/health
echo     - AI Service   : http://127.0.0.1:8000/health
echo   Keep the 3 service windows open while using FarmPulse AI.
echo   Close those 3 windows when you want to stop the servers.
echo ============================================================
pause
endlocal
