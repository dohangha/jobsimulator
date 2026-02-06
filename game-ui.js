// Game UI Management
const gameUI = {
    // Initialize game UI
    init: function() {
        this.setupUIListeners();
        this.updateTimeDisplay();
        this.startGameTimer();
    },
    
    // Update time display
    updateTimeDisplay: function() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('vi-VN', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        });
        document.getElementById('current-time').textContent = timeString;
    },
    
    // Start game timer
    startGameTimer: function() {
        let seconds = 0;
        this.gameTimer = setInterval(() => {
            seconds++;
            const minutes = Math.floor(seconds / 60);
            const secs = seconds % 60;
            document.getElementById('time-spent').textContent = 
                `${minutes}:${secs.toString().padStart(2, '0')}`;
        }, 1000);
    },
    
    // Stop game timer
    stopGameTimer: function() {
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
        }
    },
    
    // Setup UI event listeners
    setupUIListeners: function() {
        // Task timer
        this.taskTimer = null;
        this.taskTimeLeft = 120; // 2 minutes in seconds
        
        // Hint cycling
        const hints = [
            "Hãy lắng nghe yêu cầu của sếp và phân tích tình huống kỹ trước khi quyết định!",
            "Đọc kỹ tất cả các lựa chọn trước khi chọn một phương án.",
            "Chú ý đến thời gian - quản lý thời gian hiệu quả là kỹ năng quan trọng!",
            "Mỗi quyết định ảnh hưởng đến điểm kỹ năng và kết quả cuối cùng.",
            "Đừng ngại thử lại nếu không đạt kết quả như mong muốn!"
        ];
        
        let currentHint = 0;
        
        document.getElementById('next-hint').addEventListener('click', function() {
            currentHint = (currentHint + 1) % hints.length;
            document.getElementById('current-hint').querySelector('p').textContent = 
                hints[currentHint];
        });
        
        // Task timer
        document.getElementById('cancel-task').addEventListener('click', function() {
            if (gameUI.taskTimer) {
                clearInterval(gameUI.taskTimer);
                gameUI.taskTimer = null;
            }
        });
    },
    
    // Start task timer
    startTaskTimer: function(duration = 120) {
        this.taskTimeLeft = duration;
        const timerElement = document.getElementById('task-timer');
        
        if (this.taskTimer) {
            clearInterval(this.taskTimer);
        }
        
        this.taskTimer = setInterval(() => {
            this.taskTimeLeft--;
            
            const minutes = Math.floor(this.taskTimeLeft / 60);
            const seconds = this.taskTimeLeft % 60;
            timerElement.textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            // Change color when time is running out
            if (this.taskTimeLeft <= 30) {
                timerElement.style.color = '#EF4444';
            }
            
            if (this.taskTimeLeft <= 0) {
                clearInterval(this.taskTimer);
                this.timeOutTask();
            }
        }, 1000);
    },
    
    // Handle task timeout
    timeOutTask: function() {
        alert('⏰ Hết thời gian! Nhiệm vụ đã tự động hủy.');
        document.getElementById('cancel-task').click();
    },
    
    // Update progress bar
    updateProgressBar: function(current, total) {
        const percent = (current / total) * 100;
        const fillElement = document.getElementById('overall-progress');
        const percentElement = document.getElementById('progress-percent');
        
        fillElement.style.width = `${percent}%`;
        percentElement.textContent = `${Math.round(percent)}%`;
        
        document.getElementById('progress-text').textContent = 
            `Tiến độ: ${current}/${total}`;
        document.getElementById('scenario-count').textContent = 
            `${current}/${total}`;
    },
    
    // Update skill bars
    updateSkillBars: function(skills) {
        Object.entries(skills).forEach(([skill, data]) => {
            const bar = document.getElementById(`${skill}-bar`);
            const score = document.getElementById(`${skill}-score`);
            
            if (bar && score) {
                const percentage = (data.score / data.max) * 100;
                bar.style.width = `${percentage}%`;
                score.textContent = data.score;
            }
        });
    },
    
    // Add history entry
    addHistory: function(text) {
        const historyList = document.getElementById('history-list');
        const now = new Date();
        const timeString = now.toLocaleTimeString('vi-VN', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <i class="fas fa-calendar-check"></i>
            <span>${text}</span>
            <small>${timeString}</small>
        `;
        
        historyList.insertBefore(historyItem, historyList.firstChild);
        
        // Keep only last 5 items
        while (historyList.children.length > 5) {
            historyList.removeChild(historyList.lastChild);
        }
    },
    
    // Show achievement
    showAchievement: function(title, description) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-trophy"></i>
                <div>
                    <h4>🏆 Thành tựu đạt được!</h4>
                    <p><strong>${title}</strong> - ${description}</p>
                </div>
                <button class="close-notification">&times;</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Close button
        notification.querySelector('.close-notification').addEventListener('click', () => {
            notification.remove();
        });
    },
    
    // Show game over modal
    showGameOver: function(finalScore, scenariosCompleted, totalScenarios, timeSpent, skillsImproved) {
        document.getElementById('final-score-value').textContent = finalScore;
        document.getElementById('final-scenarios').textContent = 
            `${scenariosCompleted}/${totalScenarios}`;
        document.getElementById('final-time').textContent = timeSpent;
        document.getElementById('final-skills').textContent = skillsImproved;
        
        // Show achievements based on score
        if (finalScore >= 90) {
            this.showAchievement('Xuất sắc!', 'Điểm số gần như hoàn hảo!');
        } else if (finalScore >= 70) {
            this.showAchievement('Rất tốt!', 'Bạn đã làm việc rất hiệu quả!');
        }
        
        // Show modal
        setTimeout(() => {
            document.getElementById('game-over-modal').style.display = 'flex';
        }, 1000);
    },
    
    // Update scenario display
    updateScenarioDisplay: function(scenario) {
        document.getElementById('scenario-number').textContent = 
            `Kịch bản ${scenario.id}`;
        document.getElementById('scenario-time').textContent = scenario.time;
        document.getElementById('scenario-title').textContent = scenario.title;
        document.getElementById('scenario-description').innerHTML = 
            `<p>${scenario.description}</p>`;
        
        // Add history entry
        this.addHistory(`Bắt đầu: ${scenario.title}`);
    }
};

// Initialize game UI when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    gameUI.init();
});