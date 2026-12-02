@echo off
setlocal
set "PATH=%~dp0..\.tools\node;%PATH%"
cd /d "%~dp0"
echo Starting Soham Samanta Portfolio at http://localhost:5173 ...
npm run dev -- --port 5173
pause
