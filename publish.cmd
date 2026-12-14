@echo off
rem Double-click this file to publish the portfolio to https://apsana-r-portfolio.vercel.app
cd /d "%~dp0"
where vercel >nul 2>nul || call npm install -g vercel
call vercel whoami >nul 2>nul || call vercel login
call vercel deploy --prod --yes
echo.
echo Done. Open https://apsana-r-portfolio.vercel.app to check (refresh with Ctrl+F5).
pause
