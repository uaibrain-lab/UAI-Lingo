@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo =============================================
echo  UAIBRAIN LINGUAS v0.37.0 - SERVIDOR LOCAL
echo =============================================
echo.
where py >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo Abrindo http://127.0.0.1:8017
  start "" "http://127.0.0.1:8017"
  py -3 -m http.server 8017 --bind 127.0.0.1
  goto :end
)
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo Abrindo http://127.0.0.1:8017
  start "" "http://127.0.0.1:8017"
  python -m http.server 8017 --bind 127.0.0.1
  goto :end
)
echo ERRO: Python nao encontrado. Instale Python 3 e execute este arquivo novamente.
:end
echo.
pause
