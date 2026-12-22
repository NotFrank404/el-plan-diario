@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
echo ==================================================
echo   El Plan Diario - Servidor Local
echo   Direccion: http://127.0.0.1:8080
echo   (Deja esta ventana abierta mientras uses la web)
echo ==================================================
start "" "http://127.0.0.1:8080"
node servidor-local.mjs
pause
