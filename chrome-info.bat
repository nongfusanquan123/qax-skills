@echo off
echo 🔍 Chrome 窗口信息检测
echo ========================================
echo.

echo 📊 正在获取 Chrome 进程信息...
tasklist /fi "imagename eq chrome.exe" /v

echo.
echo 💡 提示：
echo   如果您想关闭特定的 Chrome 进程，可以使用命令：taskkill /PID [进程ID] /F
echo   例如：taskkill /PID 12684 /F
echo.
echo 🎯 您的 Visual Skill 窗口应该显示包含 "Visual Skill" 标题的进程
echo.