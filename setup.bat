@echo off
setlocal enabledelayedexpansion
title SJBIT Day 3 - Student Labs Setup ^& Launch
echo [1/3] Checking Node.js...
node -v
if not exist node_modules (
    echo [2/3] Installing dependencies...
    call npm.cmd install --no-audit --no-fund
) else (
    echo [2/3] node_modules verified.
)
echo [3/3] Launching Day 3 Labs (/?lab=1)...
node ./node_modules/vite/bin/vite.js --open /?lab=1
pause
