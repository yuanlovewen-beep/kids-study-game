@echo off
chcp 65001 >nul
title 萌寵星願學園 - 手機/平板連線伺服器
cd /d "%~dp0"
node server.js
pause
