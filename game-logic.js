// Game logic
let game = JSON.parse(JSON.stringify(gameData));
let currentTask = null;

// Khởi tạo game
function initGame() {
    loadGameProgress();
    renderCurrentScenario();
    setupEventListeners();
    updateUI();
}

// Load progress từ localStorage
function loadGameProgress() {
    const saved = localStorage.getItem('gameProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        game.currentScenario = progress.currentScenario || 0;
        game.totalScore = progress.totalScore || 0;
        game.skills = progress.skills || gameData.skills;
    }
}

// Lưu progress
function saveGameProgress() {
    const progress = {
        currentScenario: game.currentScenario,
        totalScore: game.totalScore,
        skills: game.skills
    };
    localStorage.setItem('gameProgress', JSON.stringify(progress));
}

// RESET GAME - Hàm mới để reset game hoàn toàn
function resetGame() {
    // Reset game state
    game = JSON.parse(JSON.stringify(gameData));
    currentTask = null;
    
    // Xóa progress từ localStorage
    localStorage.removeItem('gameProgress');
    
    // Cập nhật UI
    renderCurrentScenario();
    updateUI();
}

// Hiển thị scenario hiện tại
function renderCurrentScenario() {
    if (game.currentScenario >= game.scenarios.length) {
        completeGame();
        return;
    }

    const scenario = game.scenarios[game.currentScenario];
    
    // Update UI
    document.getElementById('scenario-title').textContent = scenario.title;
    document.getElementById('scenario-description').textContent = scenario.description;
    document.getElementById('current-time').textContent = scenario.time;
    document.getElementById('scenario-time').textContent = `Ngày 1 - ${scenario.time}`;
    
    // Render choices
    renderChoices(scenario.choices);
    
    // Update progress
    updateProgress();
}

// Render choices
function renderChoices(choices) {
    const container = document.getElementById('choices-container');
    container.innerHTML = '';
    
    choices.forEach(choice => {
        const choiceElement = document.createElement('div');
        choiceElement.className = 'choice-card';
        choiceElement.innerHTML = `
            <div class="choice-icon">
                <i class="${choice.icon}"></i>
            </div>
            <div class="choice-content">
                <h4>${choice.title}</h4>
                <p>${choice.description}</p>
            </div>
        `;
        
        choiceElement.addEventListener('click', () => selectChoice(choice));
        container.appendChild(choiceElement);
    });
    
    // Show choices container
    document.getElementById('choices-container').style.display = 'grid';
    document.getElementById('task-container').style.display = 'none';
}

// Chọn choice
function selectChoice(choice) {
    currentTask = choice.task;
    showTask(choice.task);
}

// Hiển thị task
function showTask(task) {
    // Hide choices, show task
    document.getElementById('choices-container').style.display = 'none';
    document.getElementById('task-container').style.display = 'block';
    
    // Set task content
    document.getElementById('task-title').textContent = task.title;
    document.getElementById('task-content').innerHTML = task.content;
    
    // Setup task-specific interactions
    setupTaskInteractions(task);
    
    // Update character counters
    if (task.type === 'keyword_research') {
        setupCharacterCounter('blog-title', 'char-count');
    } else if (task.type === 'writing') {
        setupCharacterCounter('tweet-response', 'tweet-char-count');
    }
}

// Setup character counter
function setupCharacterCounter(textareaId, counterId) {
    const textarea = document.getElementById(textareaId);
    const counter = document.getElementById(counterId);
    
    if (textarea && counter) {
        counter.textContent = textarea.value.length;
        textarea.addEventListener('input', function() {
            counter.textContent = this.value.length;
        });
    }
}

// Setup task interactions
function setupTaskInteractions(task) {
    // Setup checkboxes and radios
    document.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(input => {
        input.addEventListener('change', function() {
            // For radio buttons, uncheck others in group
            if (this.type === 'radio') {
                const name = this.name;
                document.querySelectorAll(`input[name="${name}"]`).forEach(radio => {
                    radio.closest('.option').classList.remove('selected');
                });
            }
            this.closest('.option').classList.toggle('selected', this.checked);
        });
    });
    
    // Setup option click
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function(e) {
            if (e.target.tagName !== 'INPUT') {
                const input = this.querySelector('input');
                if (input) {
                    if (input.type === 'checkbox') {
                        input.checked = !input.checked;
                    } else if (input.type === 'radio') {
                        input.checked = true;
                    }
                    input.dispatchEvent(new Event('change'));
                }
            }
        });
    });
}

// Submit task
function submitTask() {
    let score = 0;
    const task = currentTask;
    
    switch(task.type) {
        case 'multiple_choice':
            score = scoreMultipleChoice(task);
            break;
        case 'data_analysis':
            score = scoreMultipleChoice(task);
            break;
        case 'keyword_research':
            score = scoreKeywordResearch(task);
            break;
        case 'writing':
            score = scoreWritingTask(task);
            break;
    }
    
    // Update total score
    game.totalScore += score;
    
    // Show feedback
    showFeedback(score, task.scoring.maxScore);
    
    // Move to next scenario after delay
    setTimeout(() => {
        game.currentScenario++;
        saveGameProgress();
        renderCurrentScenario();
    }, 1500);
}

// Score multiple choice task
function scoreMultipleChoice(task) {
    let score = 0;
    const selected = [];
    const skillPoints = {};
    
    // Get selected options
    document.querySelectorAll('.option input:checked').forEach(input => {
        selected.push(input.value);
        
        // Add skill points
        if (task.scoring.points[input.value]) {
            Object.entries(task.scoring.points[input.value]).forEach(([skill, points]) => {
                skillPoints[skill] = (skillPoints[skill] || 0) + points;
            });
        }
    });
    
    // Check correct answers
    const correctAnswers = task.scoring.correctAnswers || [];
    const correctSelected = selected.filter(value => correctAnswers.includes(value));
    
    // Calculate base score
    score = Math.min(correctSelected.length * 8, task.scoring.maxScore);
    
    // Bonus for perfect selection
    if (correctSelected.length === correctAnswers.length && 
        selected.length === correctAnswers.length) {
        score += 5;
    }
    
    // Apply skill points
    Object.entries(skillPoints).forEach(([skill, points]) => {
        if (game.skills[skill]) {
            game.skills[skill].score = Math.min(
                game.skills[skill].score + points,
                game.skills[skill].max
            );
        }
    });
    
    return Math.min(score, task.scoring.maxScore);
}

// Score keyword research task
function scoreKeywordResearch(task) {
    let score = 0;
    const skillPoints = {};
    
    // Check keyword selection
    const selectedKeyword = document.querySelector('input[name="keyword"]:checked');
    if (selectedKeyword && selectedKeyword.value === task.scoring.correctKeyword) {
        score += 10;
        
        // Add skill points
        if (task.scoring.points.keyword_selection) {
            Object.entries(task.scoring.points.keyword_selection).forEach(([skill, points]) => {
                skillPoints[skill] = (skillPoints[skill] || 0) + points;
            });
        }
    }
    
    // Check title quality
    const title = document.getElementById('blog-title').value;
    if (title) {
        // Basic quality check
        const titleScore = Math.min(title.length / 3, 20);
        score += titleScore;
        
        // Add skill points for title
        if (task.scoring.points.title_quality) {
            Object.entries(task.scoring.points.title_quality).forEach(([skill, points]) => {
                skillPoints[skill] = (skillPoints[skill] || 0) + (points * (titleScore / 20));
            });
        }
    }
    
    // Apply skill points
    Object.entries(skillPoints).forEach(([skill, points]) => {
        if (game.skills[skill]) {
            game.skills[skill].score = Math.min(
                game.skills[skill].score + Math.round(points),
                game.skills[skill].max
            );
        }
    });
    
    return Math.min(score, task.scoring.maxScore);
}

// Score writing task
function scoreWritingTask(task) {
    let score = 0;
    const skillPoints = {};
    const text = document.getElementById('tweet-response').value;
    
    if (text) {
        // Length score
        const lengthScore = Math.min(text.length / 8, 15);
        score += lengthScore;
        
        // Content quality (simplified)
        const qualityIndicators = [
            { keyword: 'xin lỗi', points: 5 },
            { keyword: 'sẽ khắc phục', points: 5 },
            { keyword: 'liên hệ', points: 5 },
            { keyword: 'cảm ơn', points: 3 }
        ];
        
        let qualityScore = 0;
        qualityIndicators.forEach(indicator => {
            if (text.toLowerCase().includes(indicator.keyword)) {
                qualityScore += indicator.points;
            }
        });
        
        score += Math.min(qualityScore, 20);
        
        // Add skill points
        Object.entries(task.scoring.points).forEach(([category, skills]) => {
            Object.entries(skills).forEach(([skill, points]) => {
                skillPoints[skill] = (skillPoints[skill] || 0) + (points * 0.5);
            });
        });
    }
    
    // Apply skill points
    Object.entries(skillPoints).forEach(([skill, points]) => {
        if (game.skills[skill]) {
            game.skills[skill].score = Math.min(
                game.skills[skill].score + Math.round(points),
                game.skills[skill].max
            );
        }
    });
    
    return Math.min(score, task.scoring.maxScore);
}

// Show feedback
function showFeedback(score, maxScore) {
    const percentage = (score / maxScore) * 100;
    let message = '';
    
    if (percentage >= 90) {
        message = '🎉 Xuất sắc!';
    } else if (percentage >= 70) {
        message = '👍 Tốt lắm!';
    } else if (percentage >= 50) {
        message = '👌 Khá tốt!';
    } else {
        message = '📚 Cần cải thiện!';
    }
    
    // Create temporary feedback
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        text-align: center;
        z-index: 1000;
    `;
    feedback.innerHTML = `
        <h3>${message}</h3>
        <p style="font-size: 2em; margin: 10px 0;">${score}/${maxScore}</p>
        <p>Đang chuyển tiếp...</p>
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 1500);
}

// Update progress bar
function updateProgress() {
    const progress = ((game.currentScenario + 1) / game.scenarios.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = 
        `Scenario ${game.currentScenario + 1}/${game.scenarios.length}`;
}

// Update UI
function updateUI() {
    // Update skill bars
    Object.entries(game.skills).forEach(([skill, data]) => {
        const bar = document.getElementById(`${skill}-bar`);
        const scoreDisplay = document.getElementById(`${skill}-score`);
        
        if (bar && scoreDisplay) {
            const percentage = (data.score / data.max) * 100;
            bar.style.width = `${percentage}%`;
            scoreDisplay.textContent = data.score;
        }
    });
    
    // Update total score
    document.getElementById('total-score-value').textContent = game.totalScore;
}

// Complete game
function completeGame() {
    // Calculate final score
    const maxPossibleScore = 180; // Sum of all max scores
    const finalScore = Math.round((game.totalScore / maxPossibleScore) * 100);
    
    // Save result
    const result = {
        careerId: 'content-marketing',
        score: finalScore,
        skills: game.skills,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('latestGameResult', JSON.stringify(result));
    
    // Redirect to results page
    window.location.href = 'results.html';
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('submit-task').addEventListener('click', submitTask);
    
    document.getElementById('cancel-task').addEventListener('click', function() {
        document.getElementById('task-container').style.display = 'none';
        document.getElementById('choices-container').style.display = 'grid';
    });
}

// Thêm nút Reset Game trong game.html
function addResetButton() {
    const resetBtn = document.createElement('button');
    resetBtn.id = 'reset-game';
    resetBtn.className = 'btn btn-secondary';
    resetBtn.innerHTML = '<i class="fas fa-redo"></i> Chơi lại từ đầu';
    resetBtn.style.marginLeft = '10px';
    
    resetBtn.addEventListener('click', function() {
        if (confirm('Bạn có chắc muốn chơi lại từ đầu? Mọi tiến trình hiện tại sẽ bị xóa.')) {
            resetGame();
        }
    });
    
    // Thêm nút vào cạnh nút quay lại
    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.appendChild(resetBtn);
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    initGame();
    addResetButton();
});