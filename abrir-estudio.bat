@echo off
chcp 65001 >nul
cd /d "%~dp0estudio-videos"
set "PATH=C:\Program Files\nodejs;%PATH%"
echo ========================================================
echo   El Plan Diario - Estudio Privado de Locucion (PC)
echo   Direccion: http://127.0.0.1:8090
echo   100%% local y anonimo (no se publica en internet)
echo   (Deja esta ventana abierta mientras uses el estudio)
echo ========================================================
if not exist "node_modules\msedge-tts" (
  echo Instalando motor gratuito de voces neuronales por primera vez...
  call npm.cmd install
)
start "" "http://127.0.0.1:8090"
node servidor-estudio.mjs
pause
