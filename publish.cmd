@echo off
rem Double-click this file to publish the portfolio to https://apsana-r-portfolio.vercel.app
rem It saves the change to GitHub (https://github.com/apspinky13-rgb/apsana-r-portfolio),
rem and Vercel publishes every change on GitHub automatically.
cd /d "%~dp0"
git add -A
git commit -q -m "Update portfolio"
git push
echo.
echo Done. The live site updates in about a minute: https://apsana-r-portfolio.vercel.app (refresh with Ctrl+F5).
pause
