@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;C:\Program Files (x86)\cloudflared;C:\Program Files\cloudflared;%LOCALAPPDATA%\Microsoft\WinGet\Links;%PATH%"

echo ==============================================================
echo   EL PLAN DIARIO — SERVIDOR PUBLICO DESDE TU ORDENADOR
echo ==============================================================
echo   1) Encendiendo tu servidor local en http://127.0.0.1:8080 ...
start "El Plan Diario - Servidor Local" /MIN node servidor-local.mjs
timeout /t 2 /nobreak >nul

echo   2) Abriendo tunel seguro HTTPS con Cloudflare...
echo   (Copia el enlace https://....trycloudflare.com que aparecera abajo)
echo   (Deja esta ventana abierta mientras quieras que la web sea publica)
echo ==============================================================
echo.

cloudflared tunnel --url http://127.0.0.1:8080
pause
