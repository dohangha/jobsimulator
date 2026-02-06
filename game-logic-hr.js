// Game logic cho HR Specialist
let game = JSON.parse(JSON.stringify(gameData));
let currentTask = null;

// HÀM QUAN TRỌNG: initGameHR phải tồn tại
function initGameHR() {
    console.log('Initializing HR Specialist game...');
    loadGameProgress();
    renderCurrentScenario();
    setupEventListeners();
    updateUI();
    
    // Update career info
    updateCareerInfoHR();
}

function updateCareerInfoHR() {
    const careerBadge = document.querySelector('.current-career-info .career-badge');
    if (careerBadge) {
        careerBadge.querySelector('i').className = 'fas fa-users';
        careerBadge.querySelector('h3').textContent = 'HR Specialist';
        careerBadge.querySelector('.difficulty-tag').textContent = 'Dễ';
        careerBadge.querySelector('.difficulty-tag').className = 'difficulty-tag easy';
    }
}

// Load progress từ localStorage cho HR
function loadGameProgress() {
    const saved = localStorage.getItem('gameProgressHR');
    if (saved) {
        try {
            const progress = JSON.parse(saved);
            game.currentScenario = progress.currentScenario || 0;
            game.totalScore = progress.totalScore || 0;
            game.skills = progress.skills || gameData.skills;
            console.log('Loaded HR progress:', progress);
        } catch (e) {
            console.error('Error loading HR progress:', e);
        }
    }
}

// Lưu progress
function saveGameProgress() {
    const progress = {
        currentScenario: game.currentScenario,
        totalScore: game.totalScore,
        skills: game.skills
    };
    localStorage.setItem('gameProgressHR', JSON.stringify(progress));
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
    document.getElementById('scenario-description').innerHTML = `<p>${scenario.description}</p>`;
    document.getElementById('current-time').textContent = scenario.time;
    document.getElementById('scenario-time').textContent = `${scenario.time}`;
    
    // Render choices
    renderChoices(scenario.choices);
    
    // Update progress
    updateProgress();
    
    // Update game UI
    gameUI.updateScenarioDisplay(scenario);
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
    
    // Start task timer
    gameUI.startTaskTimer(180); // 3 minutes for HR tasks
}

// Hiển thị task
function showTask(task) {
    // Hide choices, show task
    document.getElementById('choices-container').style.display = 'none';
    document.getElementById('task-container').style.display = 'block';
    
    // Set task content
    document.getElementById('task-title').textContent = task.title;
    document.getElementById('task-description').innerHTML = `<p>${task.description}</p>`;
    document.getElementById('task-content').innerHTML = task.content;
    
    // Setup task-specific interactions
    setupTaskInteractions(task);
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
    
    // Setup form inputs for planning task
    if (task.type === 'planning') {
        const inputs = document.querySelectorAll('.planning-form input, .planning-form select, .planning-form textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.style.borderColor = '#4F46E5';
            });
        });
    }
}

// Submit task
function submitTask() {
    let score = 0;
    const task = currentTask;
    
    switch(task.type) {
        case 'multiple_choice':
            score = scoreMultipleChoice(task);
            break;
        case 'situation_response':
            score = scoreSituationResponse(task);
            break;
        case 'role_play':
            score = scoreMultipleChoice(task);
            break;
        case 'policy_analysis':
            score = scoreMultipleChoice(task);
            break;
        case 'negotiation':
            score = scoreMultipleChoice(task);
            break;
        case 'compensation_package':
            score = scoreMultipleChoice(task);
            break;
        case 'planning':
            score = scorePlanningTask(task);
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
        updateUI();
    }, 1500);
}

// Score multiple choice task (dùng chung cho HR)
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
    const pointsPerCorrect = task.scoring.maxScore / correctAnswers.length;
    score = Math.min(correctSelected.length * pointsPerCorrect, task.scoring.maxScore);
    
    // Bonus for perfect selection
    if (correctSelected.length === correctAnswers.length && 
        selected.length === correctAnswers.length) {
        score += 5;
    }
    
    // Penalty for wrong answers
    const wrongAnswers = selected.filter(value => !correctAnswers.includes(value));
    score = Math.max(score - (wrongAnswers.length * 2), 0);
    
    // Apply skill points
    Object.entries(skillPoints).forEach(([skill, points]) => {
        if (game.skills[skill]) {
            game.skills[skill].score = Math.min(
                Math.max(game.skills[skill].score + points, 0),
                game.skills[skill].max
            );
        }
    });
    
    return Math.min(score, task.scoring.maxScore);
}

// Score situation response (radio buttons)
function scoreSituationResponse(task) {
    let score = 0;
    const selected = document.querySelector('input[name="behavior_question"]:checked');
    
    if (selected) {
        if (selected.value === task.scoring.correctAnswer) {
            score = task.scoring.maxScore;
            
            // Apply skill points
            if (task.scoring.points[selected.value]) {
                Object.entries(task.scoring.points[selected.value]).forEach(([skill, points]) => {
                    if (game.skills[skill]) {
                        game.skills[skill].score = Math.min(
                            game.skills[skill].score + points,
                            game.skills[skill].max
                        );
                    }
                });
            }
        } else {
            score = Math.max(task.scoring.maxScore * 0.3, 0);
            
            // Apply partial skill points
            if (task.scoring.points[selected.value]) {
                Object.entries(task.scoring.points[selected.value]).forEach(([skill, points]) => {
                    if (game.skills[skill]) {
                        game.skills[skill].score = Math.min(
                            game.skills[skill].score + (points * 0.5),
                            game.skills[skill].max
                        );
                    }
                });
            }
        }
    }
    
    return score;
}

// Score planning task
function scorePlanningTask(task) {
    let score = 0;
    const skillPoints = {};
    
    // Check hiring count
    const hiringCount = parseInt(document.getElementById('hiring-count').value) || 0;
    if (hiringCount === task.scoring.criteria.hiring_count.target) {
        score += task.scoring.criteria.hiring_count.points;
        skillPoints.organization = (skillPoints.organization || 0) + 5;
    } else if (Math.abs(hiringCount - task.scoring.criteria.hiring_count.target) <= 2) {
        score += task.scoring.criteria.hiring_count.points * 0.5;
        skillPoints.organization = (skillPoints.organization || 0) + 3;
    }
    
    // Check priority position
    const priorityPosition = document.getElementById('priority-position').value;
    if (priorityPosition === task.scoring.criteria.priority_position.correct) {
        score += task.scoring.criteria.priority_position.points;
        skillPoints.problem_solving = (skillPoints.problem_solving || 0) + 5;
    }
    
    // Check training budget
    const trainingBudget = parseInt(document.getElementById('training-budget').value) || 0;
    if (Math.abs(trainingBudget - task.scoring.criteria.training_budget.target) <= 
        task.scoring.criteria.training_budget.range) {
        score += task.scoring.criteria.training_budget.points;
        skillPoints.organization = (skillPoints.organization || 0) + 5;
    }
    
    // Check training program
    const trainingProgram = document.getElementById('training-program').value.toLowerCase();
    let keywordCount = 0;
    task.scoring.criteria.training_program.keywords.forEach(keyword => {
        if (trainingProgram.includes(keyword)) {
            keywordCount++;
        }
    });
    
    if (keywordCount >= 2) {
        score += task.scoring.criteria.training_program.points;
        skillPoints.communication = (skillPoints.communication || 0) + 7;
    } else if (keywordCount === 1) {
        score += task.scoring.criteria.training_program.points * 0.5;
        skillPoints.communication = (skillPoints.communication || 0) + 4;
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

// Show feedback
function showFeedback(score, maxScore) {
    const percentage = (score / maxScore) * 100;
    let message = '';
    let emoji = '';
    
    if (percentage >= 90) {
        message = '🎉 Xuất sắc! Bạn có tố chất HR thực thụ!';
        emoji = '🎯';
    } else if (percentage >= 70) {
        message = '👍 Rất tốt! Kỹ năng HR của bạn rất ấn tượng!';
        emoji = '⭐';
    } else if (percentage >= 50) {
        message = '👌 Khá tốt! Tiếp tục luyện tập nhé!';
        emoji = '📚';
    } else {
        message = '📚 Cần học hỏi thêm! Đừng nản lòng!';
        emoji = '💪';
    }
    
    // Show feedback in game UI
    gameUI.addHistory(`${emoji} Đạt ${score}/${maxScore} điểm`);
    
    // Create feedback modal
    const feedback = document.createElement('div');
    feedback.className = 'feedback-modal';
    feedback.innerHTML = `
        <div class="feedback-content">
            <h3>${message}</h3>
            <div class="score-display">
                <span class="score-value">${score}/${maxScore}</span>
                <span class="score-percent">(${Math.round(percentage)}%)</span>
            </div>
            <p>Kỹ năng của bạn đã được cập nhật!</p>
            <button class="btn btn-primary continue-btn">Tiếp tục</button>
        </div>
    `;
    
    document.body.appendChild(feedback);
    
    // Continue button
    feedback.querySelector('.continue-btn').addEventListener('click', () => {
        feedback.remove();
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (document.body.contains(feedback)) {
            feedback.remove();
        }
    }, 3000);
}

// Update progress bar
function updateProgress() {
    const progress = ((game.currentScenario + 1) / game.scenarios.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = 
        `Kịch bản ${game.currentScenario + 1}/${game.scenarios.length}`;
    
    // Update overall progress
    gameUI.updateProgressBar(game.currentScenario + 1, game.scenarios.length);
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
    
    // Update correct count (simplified)
    const correctCount = Math.floor(game.totalScore / 10);
    document.getElementById('correct-count').textContent = correctCount;
}

// Complete game
function completeGame() {
    // Calculate final score
    const maxPossibleScore = game.scenarios.reduce((sum, scenario) => {
        return sum + Math.max(...scenario.choices.map(choice => choice.task.scoring.maxScore));
    }, 0);
    
    const finalScore = Math.round((game.totalScore / maxPossibleScore) * 100);
    
    // Save result
    const result = {
        careerId: 'hr-specialist',
        score: finalScore,
        skills: game.skills,
        scenariosCompleted: game.scenarios.length,
        totalScenarios: game.scenarios.length,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('latestGameResult', JSON.stringify(result));
    
    // Update career progress
    updateCareerScore('hr-specialist', finalScore);
    
    // Show game over modal
    gameUI.showGameOver(
        finalScore,
        game.scenarios.length,
        game.scenarios.length,
        `${Math.floor(game.totalScore / 5)} phút`,
        Object.values(game.skills).filter(skill => skill.score > 50).length
    );
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('submit-task').addEventListener('click', submitTask);
    
    document.getElementById('cancel-task').addEventListener('click', function() {
        document.getElementById('task-container').style.display = 'none';
        document.getElementById('choices-container').style.display = 'grid';
        
        // Stop task timer
        if (gameUI.taskTimer) {
            clearInterval(gameUI.taskTimer);
            gameUI.taskTimer = null;
        }
    });
}

// Reset game
function resetGame() {
    // Reset game state
    game = JSON.parse(JSON.stringify(gameData));
    currentTask = null;
    
    // Xóa progress từ localStorage
    localStorage.removeItem('gameProgressHR');
    
    // Cập nhật UI
    renderCurrentScenario();
    updateUI();
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Check which career is active
    const currentCareer = localStorage.getItem('currentCareer') || 'content-marketing';
    
    if (currentCareer === 'hr-specialist') {
        initGameHR();
    } else {
        // Use existing game logic for other careers
        initGame();
    }
    
    // Add reset button
    addResetButton();
});

// Thêm nút Reset Game
function addResetButton() {
    const resetBtn = document.createElement('button');
    resetBtn.id = 'reset-game';
    resetBtn.className = 'btn btn-secondary';
    resetBtn.innerHTML = '<i class="fas fa-redo"></i> Chơi lại từ đầu';
    resetBtn.style.marginLeft = '10px';
    
    resetBtn.addEventListener('click', function() {
        if (confirm('Bạn có chắc muốn chơi lại từ đầu? Mọi tiến trình hiện tại sẽ bị xóa.')) {
            const currentCareer = localStorage.getItem('currentCareer') || 'content-marketing';
            if (currentCareer === 'hr-specialist') {
                resetGame();
            } else {
                // Use existing reset function for other careers
                if (typeof resetGame === 'function') {
                    resetGame();
                }
            }
        }
    });
    
    // Thêm nút vào cạnh nút quay lại
    const backButton = document.querySelector('.game-controls');
    if (backButton) {
        backButton.appendChild(resetBtn);
    }
}