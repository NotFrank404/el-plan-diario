@echo off
chcp 65001 >nul
cd /d "%~dp0estudio-videos"
set "PATH=C:\Program Files\nodejs;%PATH%"
echo ========================================================
echo   El Plan Diario - Estudio Privado de Voz y Video (PC)
echo   Direccion: http://127.0.0.1:8090
echo   100%% local y anonimo (no se publica en internet)
echo   (Deja esta ventana abierta mientras uses el estudio)
echo ========================================================
if not exist "node_modules\msedge-tts" (
  echo Instalando motores gratuitos de voz y video por primera vez...
  call npm.cmd install
  if errorlevel 1 goto error_instalacion
)
if not exist "node_modules\ffmpeg-static\ffmpeg.exe" (
  echo Instalando motor local de edicion MP4 por primera vez...
  call npm.cmd install
  if errorlevel 1 goto error_instalacion
  if not exist "node_modules\ffmpeg-static\ffmpeg.exe" call npm.cmd rebuild ffmpeg-static
  if not exist "node_modules\ffmpeg-static\ffmpeg.exe" goto error_instalacion
)
start "" "http://127.0.0.1:8090"
node servidor-estudio.mjs
pause
exit /b

:error_instalacion
echo No se pudo instalar el motor. Revisa tu conexion y vuelve a abrir el Estudio.
pause
exit /b 1
