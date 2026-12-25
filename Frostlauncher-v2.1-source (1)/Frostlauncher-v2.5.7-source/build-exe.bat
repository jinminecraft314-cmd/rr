@echo off
cd /d "%~dp0"
echo ================================================
echo   Frostlauncher v2.5.7 - Windows (.exe) Builder
echo ================================================
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
  echo [ERROR] Node.js LTS not found. Install from https://nodejs.org/
  pause
  exit /b 1
)
echo [1/4] Installing base dependencies...
call npm install --legacy-peer-deps --no-audit --no-fund
if %ERRORLEVEL% NEQ 0 (
  echo [ERROR] npm install failed.
  pause
  exit /b 1
)
echo [2/4] Installing Electron desktop dependencies...
call npm install --legacy-peer-deps --no-audit --no-fund minecraft-launcher-core msmc discord-rpc adm-zip
if %ERRORLEVEL% NEQ 0 (
  echo [ERROR] Desktop runtime install failed.
  pause
  exit /b 1
)
call npm install --legacy-peer-deps --no-audit --no-fund -D electron electron-builder
if %ERRORLEVEL% NEQ 0 (
  echo [ERROR] electron-builder install failed.
  pause
  exit /b 1
)
echo [3/4] Building lightweight UI...
call npx vite build --base=./
if %ERRORLEVEL% NEQ 0 (
  echo [ERROR] UI build failed.
  pause
  exit /b 1
)
echo [4/4] Packaging Windows .exe (NSIS + Portable)...
call npx electron-builder --win nsis portable --publish never
if %ERRORLEVEL% NEQ 0 (
  echo [ERROR] electron-builder failed.
  pause
  exit /b 1
)
echo Done! Opening release folder...
if exist "%~dp0release" explorer "%~dp0release"
pause