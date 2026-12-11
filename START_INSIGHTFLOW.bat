@echo off
setlocal
cd /d "%~dp0"

if not exist "node_modules\" (
  echo Installing InsightFlow dependencies...
  call npm.cmd install
  if errorlevel 1 goto failed
)

start "InsightFlow Vite server" cmd /k "cd /d ""%~dp0"" && npm.cmd run dev -- --host 127.0.0.1"
echo Waiting for the local server...
for /l %%i in (1,1,30) do (
  powershell.exe -NoProfile -Command "try { $r=Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:5173/' -TimeoutSec 1; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }" >nul 2>nul
  if not errorlevel 1 goto open
  timeout /t 1 /nobreak >nul
)

echo The server did not respond. Check the InsightFlow Vite server window for errors.
pause
exit /b 1

:open
start "" "http://127.0.0.1:5173/"
exit /b 0

:failed
echo Dependency installation failed. Check the network connection and try again.
pause
exit /b 1
