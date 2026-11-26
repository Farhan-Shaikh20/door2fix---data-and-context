@echo off
echo ========================================================
echo   Starting LiteLLM Auto-Failover Proxy for Door2Fix
echo   Listening on: http://localhost:4000
echo   OpenAI Compatible Endpoint: http://localhost:4000/v1
echo ========================================================
litellm --config "%~dp0config.yaml" --port 4000
if errorlevel 1 (
    "%LOCALAPPDATA%\Programs\Python\Python310\Scripts\litellm.exe" --config "%~dp0config.yaml" --port 4000
)
pause
