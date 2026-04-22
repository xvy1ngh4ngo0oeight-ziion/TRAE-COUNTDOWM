// 全局变量
let countdownInterval;
let targetDate;

// 当页面加载完成时执行
window.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    const targetDateInput = document.getElementById('targetDate');
    const startBtn = document.getElementById('startBtn');
    const resetBtn = document.getElementById('resetBtn');
    const messageElement = document.getElementById('message');
    
    // 开始倒计时按钮点击事件
    startBtn.addEventListener('click', function() {
        // 清除之前的倒计时
        clearInterval(countdownInterval);
        
        // 获取目标日期
        targetDate = new Date(targetDateInput.value);
        
        // 验证日期
        if (isNaN(targetDate.getTime())) {
            messageElement.textContent = '请选择有效的日期时间';
            return;
        }
        
        // 开始倒计时
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
        
        messageElement.textContent = '';
    });
    
    // 重置按钮点击事件
    resetBtn.addEventListener('click', function() {
        // 清除倒计时
        clearInterval(countdownInterval);
        
        // 重置显示
        daysElement.textContent = '00';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';
        
        messageElement.textContent = '';
    });
    
    // 更新倒计时函数
    function updateCountdown() {
        const now = new Date();
        const timeLeft = targetDate - now;
        
        // 检查是否倒计时结束
        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            daysElement.textContent = '00';
            hoursElement.textContent = '00';
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
            messageElement.textContent = '倒计时结束！';
            return;
        }
        
        // 计算剩余时间
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // 更新显示
        daysElement.textContent = formatNumber(days);
        hoursElement.textContent = formatNumber(hours);
        minutesElement.textContent = formatNumber(minutes);
        secondsElement.textContent = formatNumber(seconds);
    }
    
    // 格式化数字为两位数
    function formatNumber(num) {
        return num < 10 ? '0' + num : num;
    }
});