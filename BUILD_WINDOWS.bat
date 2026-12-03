@echo off
setlocal
cd /d "%~dp0"
echo ===============================================
echo   SCHOOL RESULT PRO - WINDOWS DESKTOP BUILD
echo ===============================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js LTS is required. Install from https://nodejs.org/ then reopen this file.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Reinstall Node.js LTS.
  pause
  exit /b 1
)
echo Installing dependencies. Internet is required on first build...
call npm install
if errorlevel 1 goto failed
echo Creating Windows Installer and Portable EXE...
call npm run dist-win
if errorlevel 1 goto failed
echo.
echo BUILD COMPLETE. Open the dist folder.
pause
exit /b 0
:failed
echo.
echo BUILD FAILED. Keep this window open and send me the error screenshot.
pause
exit /b 1
