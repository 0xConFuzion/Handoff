@echo off
rem Launch Handoff Runner on Windows.
rem
rem   run.bat              :: start and open a browser
rem   run.bat --no-open    :: start without opening a browser
rem   run.bat --port 9000  :: pick a port
rem
rem Double-clickable: a window stays open on errors so you can read them.
rem Requires Python 3.10+ (python.org, with the `py` launcher). The stock
rem `python` shim that opens the Microsoft Store is NOT sufficient.
setlocal EnableExtensions

cd /d "%~dp0"

rem Prefer the Python launcher (`py -3`); fall back to `python` on PATH.
set PY=py -3
%PY% -c "exit()" >NUL 2>&1
if errorlevel 1 set PY=python

rem Fail closed on old interpreters instead of dying later in Flask.
%PY% -c "import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)" >NUL 2>&1
if errorlevel 1 (
  echo Handoff Runner needs Python 3.10 or newer.
  echo Install it from https://www.python.org/downloads/ ^(tick "Add python.exe to PATH"^).
  pause
  exit /b 1
)

rem Reuse the project venv when present; otherwise create and fill it.
if not exist ".venv\Scripts\python.exe" (
  echo Creating .venv ^(first run only^)...
  %PY% -m venv .venv
  if errorlevel 1 (
    echo Could not create the virtual environment.
    pause
    exit /b 1
  )
)
set VENV_PY=.venv\Scripts\python.exe

"%VENV_PY%" -c "import flask" >NUL 2>&1
if errorlevel 1 (
  echo Installing dependencies ^(first run only^)...
  "%VENV_PY%" -m pip install --upgrade pip
  "%VENV_PY%" -m pip install -r requirements.txt
  if errorlevel 1 (
    echo Dependency install failed - check your network and retry.
    pause
    exit /b 1
  )
)

"%VENV_PY%" app.py %*
if errorlevel 1 pause
