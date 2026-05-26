# Chrome 窗口信息检测脚本（简化版）

Write-Host "🔍 Chrome 窗口信息检测" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

# 获取所有 Chrome 进程
$chromeProcesses = Get-Process chrome -ErrorAction SilentlyContinue

if (-not $chromeProcesses) {
    Write-Host "❌ 未找到 Chrome 进程" -ForegroundColor Red
    exit
}

Write-Host "📊 发现 $($chromeProcesses.Count) 个 Chrome 进程" -ForegroundColor Yellow
Write-Host ""

# 显示每个 Chrome 进程的详细信息
foreach ($process in $chromeProcesses) {
    Write-Host "📋 进程信息：" -ForegroundColor Cyan
    Write-Host "  进程 ID: $($process.Id)" -ForegroundColor White
    Write-Host "  进程名称: $($process.ProcessName)" -ForegroundColor White
    Write-Host "  内存使用: $([math]::Round($process.WorkingSet / 1MB, 2)) MB" -ForegroundColor White
    Write-Host "  CPU 时间: $($process.TotalProcessorTime)" -ForegroundColor White
    Write-Host "  启动时间: $($process.StartTime)" -ForegroundColor White
    
    if ($process.MainWindowTitle) {
        Write-Host "  窗口标题: $($process.MainWindowTitle)" -ForegroundColor White
        
        # 检查是否包含 Visual Skill 相关的窗口
        if ($process.MainWindowTitle.Contains("Visual Skill")) {
            Write-Host "  🎯 这是您的 Visual Skill 窗口！" -ForegroundColor Green
        }
    }
    else {
        Write-Host "  窗口标题: 无标题窗口" -ForegroundColor Gray
    }
    
    Write-Host ""
}

Write-Host "💡 提示：" -ForegroundColor Cyan
Write-Host "  如果您想关闭特定的 Chrome 进程，可以使用命令：taskkill /PID <进程ID> /F" -ForegroundColor White