@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 22 or newer from nodejs.org first. & pause & exit /b 1)
set PORT=8126
start "" "http://127.0.0.1:8126"
node --env-file-if-exists=.env server.mjs
pause
