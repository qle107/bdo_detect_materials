@echo off
cd /d "%~dp0"
set URL=http://localhost:8765/index.html
where node >nul 2>nul
if %errorlevel%==0 (
  start "" "%URL%"
  node server.js
  goto :eof
)
where py >nul 2>nul
if %errorlevel%==0 (
  start "" "%URL%"
  py -m http.server 8765 --bind 127.0.0.1
  goto :eof
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "" "%URL%"
  python -m http.server 8765 --bind 127.0.0.1
  goto :eof
)
echo.
echo Could not find Node.js or Python.
echo Open index.html directly, or use VS Code Live Server.
pause
