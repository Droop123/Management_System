@echo off
echo ==========================================
echo    Fetching All Database Entries
echo ==========================================
echo.

cd civic-connect-backend
python dump_all_data.py

echo.
echo ==========================================
echo    End of Database Entries
echo ==========================================
echo.
pause
