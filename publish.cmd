@echo off
rem Double-click this file to publish the portfolio to https://apsana-r-portfolio.vercel.app
rem It also saves the change to GitHub: https://github.com/apspinky13-rgb/apsana-r-portfolio
cd /d "%~dp0"
where git >nul 2>nul && (
  git add -A
  git commit -q -m "Update portfolio" 2>nul
  git push -q
)
where vercel >nul 2>nul || call npm install -g vercel
call vercel whoami >nul 2>nul || call vercel login
call vercel deploy --prod --yes
echo.
echo Done. Open https://apsana-r-portfolio.vercel.app to check (refresh with Ctrl+F5).
pause
