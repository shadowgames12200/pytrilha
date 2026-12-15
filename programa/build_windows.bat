@echo off
python -m pip install --upgrade pyinstaller
pyinstaller --clean --noconfirm ..\pytrilha_desktop.spec
if errorlevel 1 (
  echo Falha ao gerar o executavel.
  pause
  exit /b 1
)
echo Executavel gerado em dist\PyTrilhaDesktop.exe
pause
