// Dữ liệu nghề nghiệp mở rộng
const careers = [
    {
        id: 'content-marketing',
        title: 'Content Marketing',
        icon: 'fas fa-pen-fancy',
        description: 'Sáng tạo nội dung, quản lý mạng xã hội, viết blog, xây dựng chiến lược content.',
        skills: ['Viết lách', 'Sáng tạo', 'SEO', 'Phân tích', 'Social Media'],
        difficulty: 'Dễ',
        duration: '20 phút',
        unlocked: true,
        score: 0,
        requirements: null,
        color: '#4F46E5'
    },
    {
        id: 'marketing-executive',
        title: 'Marketing Executive',
        icon: 'fas fa-chart-line',
        description: 'Lập kế hoạch marketing, quản lý chiến dịch, phân tích thị trường, đo lường ROI.',
        skills: ['Chiến lược', 'Phân tích', 'Quản lý', 'Budget', 'KPI'],
        difficulty: 'Trung bình',
        duration: '30 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'content-marketing',
            minScore: 70
        },
        color: '#7C3AED'
    },
    {
        id: 'business-analyst',
        title: 'Business Analyst',
        icon: 'fas fa-chart-pie',
        description: 'Phân tích yêu cầu nghiệp vụ, tối ưu quy trình, đưa ra giải pháp công nghệ.',
        skills: ['Phân tích', 'Logic', 'Giao tiếp', 'Giải pháp', 'Data'],
        difficulty: 'Trung bình',
        duration: '35 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'marketing-executive',
            minScore: 75
        },
        color: '#10B981'
    },
    {
        id: 'ui-ux-designer',
        title: 'UI/UX Designer',
        icon: 'fas fa-palette',
        description: 'Thiết kế giao diện người dùng, nghiên cứu trải nghiệm, tạo prototype.',
        skills: ['Sáng tạo', 'Thẩm mỹ', 'Figma', 'Người dùng', 'Wireframe'],
        difficulty: 'Trung bình',
        duration: '30 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'business-analyst',
            minScore: 75
        },
        color: '#F59E0B'
    },
    {
        id: 'content-leader',
        title: 'Content Leader',
        icon: 'fas fa-crown',
        description: 'Quản lý đội ngũ content, xây dựng chiến lược nội dung, đo lường hiệu quả.',
        skills: ['Lãnh đạo', 'Chiến lược', 'Quản lý', 'Phân tích', 'Teamwork'],
        difficulty: 'Khó',
        duration: '45 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'content-marketing',
            minScore: 85
        },
        color: '#8B5CF6'
    },
    {
        id: 'hr-specialist',
        title: 'HR Specialist',
        icon: 'fas fa-users',
        description: 'Tuyển dụng, đào tạo nhân sự, quản lý phúc lợi, phát triển văn hóa công ty.',
        skills: ['Giao tiếp', 'Tổ chức', 'Đàm phán', 'Luật', 'Tuyển dụng'],
        difficulty: 'Dễ',
        duration: '25 phút',
        unlocked: true,
        score: 0,
        requirements: null,
        color: '#EC4899'
    },
    {
        id: 'hr-manager',
        title: 'HR Manager',
        icon: 'fas fa-user-tie',
        description: 'Quản lý bộ phận HR, phát triển chiến lược nhân sự, xây dựng chính sách.',
        skills: ['Lãnh đạo', 'Chiến lược', 'Quản lý', 'Phát triển', 'Policy'],
        difficulty: 'Khó',
        duration: '45 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'hr-specialist',
            minScore: 80
        },
        color: '#EF4444'
    },
    {
        id: 'marketing-manager',
        title: 'Marketing Manager',
        icon: 'fas fa-bullhorn',
        description: 'Lãnh đạo đội ngũ marketing, xây dựng chiến lược tổng thể, quản lý ngân sách.',
        skills: ['Lãnh đạo', 'Chiến lược', 'Quản lý', 'Tài chính', 'Team Building'],
        difficulty: 'Khó',
        duration: '50 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'marketing-executive',
            minScore: 85
        },
        color: '#3B82F6'
    },
    {
        id: 'ux-ui-leader',
        title: 'UX/UI Leader',
        icon: 'fas fa-layer-group',
        description: 'Lãnh đạo đội ngũ thiết kế, định hướng trải nghiệm người dùng.',
        skills: ['Lãnh đạo', 'Nghiên cứu', 'Chiến lược', 'Thiết kế', 'Mentoring'],
        difficulty: 'Khó',
        duration: '45 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'ui-ux-designer',
            minScore: 85
        },
        color: '#F97316'
    },
    {
        id: 'product-manager',
        title: 'Product Manager',
        icon: 'fas fa-box-open',
        description: 'Định hướng sản phẩm, quản lý roadmap, phân tích thị trường và khách hàng.',
        skills: ['Chiến lược', 'Phân tích', 'Giao tiếp', 'Quản lý', 'Roadmap'],
        difficulty: 'Khó',
        duration: '50 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'business-analyst',
            minScore: 85
        },
        color: '#06B6D4'
    },
    {
        id: 'digital-marketing',
        title: 'Digital Marketing',
        icon: 'fas fa-globe',
        description: 'Quảng cáo online, SEO/SEM, social media marketing, email automation.',
        skills: ['SEO', 'Quảng cáo', 'Phân tích', 'Công nghệ', 'Automation'],
        difficulty: 'Trung bình',
        duration: '35 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'content-marketing',
            minScore: 75
        },
        color: '#84CC16'
    },
    {
        id: 'growth-hacker',
        title: 'Growth Hacker',
        icon: 'fas fa-rocket',
        description: 'Tăng trưởng nhanh qua thử nghiệm, data-driven marketing, công nghệ.',
        skills: ['Phân tích', 'Công nghệ', 'Sáng tạo', 'Tối ưu', 'A/B Testing'],
        difficulty: 'Khó',
        duration: '45 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'digital-marketing',
            minScore: 80
        },
        color: '#8B5CF6'
    },
    {
        id: 'ceo',
        title: 'CEO',
        icon: 'fas fa-chess-king',
        description: 'Lãnh đạo công ty, định hướng chiến lược tổng thể, quản lý toàn bộ hoạt động.',
        skills: ['Lãnh đạo', 'Chiến lược', 'Tài chính', 'Quản lý', 'Vision'],
        difficulty: 'Rất khó',
        duration: '60 phút',
        unlocked: false,
        score: 0,
        requirements: {
            previousCareer: 'marketing-manager',
            minScore: 90
        },
        color: '#000000'
    }
];

// Load dữ liệu từ localStorage
function loadCareerProgress() {
    const saved = localStorage.getItem('careerProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        careers.forEach(career => {
            if (progress[career.id]) {
                career.score = progress[career.id].score || 0;
                career.unlocked = progress[career.id].unlocked || false;
            }
        });
        checkUnlockRequirements();
    }
}

// Lưu tiến trình
function saveCareerProgress() {
    const progress = {};
    careers.forEach(career => {
        progress[career.id] = {
            score: career.score,
            unlocked: career.unlocked
        };
    });
    localStorage.setItem('careerProgress', JSON.stringify(progress));
}

// Kiểm tra điều kiện mở khóa
function checkUnlockRequirements() {
    careers.forEach(career => {
        if (career.requirements && !career.unlocked) {
            const previousCareer = careers.find(c => c.id === career.requirements.previousCareer);
            if (previousCareer && previousCareer.score >= career.requirements.minScore) {
                career.unlocked = true;
                showUnlockNotification(career);
            }
        }
    });
    saveCareerProgress();
}

// Hiển thị thông báo mở khóa
function showUnlockNotification(career) {
    const notification = document.createElement('div');
    notification.className = 'unlock-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-unlock-alt"></i>
            <div>
                <h4>🎉 Nghề mới đã mở khóa!</h4>
                <p><strong>${career.title}</strong> đã sẵn sàng để thử thách!</p>
            </div>
            <button class="close-notification">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.remove();
    });
}

// Cập nhật điểm số
function updateCareerScore(careerId, score) {
    const career = careers.find(c => c.id === careerId);
    if (career && score > career.score) {
        career.score = score;
        saveCareerProgress();
        checkUnlockRequirements();
        renderCareerCards();
        updateStats();
    }
}

// Cập nhật hàm renderCareerCards trong career-selection.js

// Hiển thị career cards - ĐẢM BẢO CÓ THÊM data attributes cho filter
function renderCareerCards() {
    const grid = document.getElementById('careers-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    // Sort careers: unlocked first, then by difficulty
    const sortedCareers = [...careers].sort((a, b) => {
        if (a.unlocked !== b.unlocked) return b.unlocked - a.unlocked;
        const difficultyOrder = { 'Dễ': 1, 'Trung bình': 2, 'Khó': 3, 'Rất khó': 4 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
    });
    
    sortedCareers.forEach(career => {
        const card = document.createElement('div');
        card.className = `career-card ${career.unlocked ? '' : 'locked'}`;
        card.dataset.careerId = career.id;
        card.dataset.difficulty = career.difficulty.toLowerCase().replace('rất ', '');
        card.dataset.unlocked = career.unlocked;
        card.dataset.completed = career.score > 0;
        
        // Difficulty badge color
        let difficultyColor = '#10B981'; // Easy
        if (career.difficulty.includes('Trung bình')) difficultyColor = '#F59E0B';
        if (career.difficulty.includes('Khó')) difficultyColor = '#EF4444';
        if (career.difficulty.includes('Rất khó')) difficultyColor = '#000000';
        
        card.innerHTML = `
            <div class="career-header" style="background: linear-gradient(135deg, ${career.color} 0%, ${career.color}99 100%);">
                <div class="career-icon">
                    <i class="${career.icon}"></i>
                </div>
                <h3 class="career-title">${career.title}</h3>
                <div class="career-status">
                    ${career.unlocked ? 
                        '<i class="fas fa-unlock"></i> Đã mở' : 
                        '<i class="fas fa-lock"></i> Chưa mở'}
                </div>
                <div class="difficulty-badge" style="background: ${difficultyColor}">
                    ${career.difficulty}
                </div>
            </div>
            
            <div class="career-content">
                <p class="career-description">${career.description}</p>
                
                <div class="career-meta">
                    <span><i class="fas fa-clock"></i> ${career.duration}</span>
                    <span><i class="fas fa-star"></i> ${getDifficultyStars(career.difficulty)}</span>
                </div>
                
                <div class="career-skills">
                    ${career.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
                
                ${career.score > 0 ? `
                    <div class="progress-container">
                        <div class="progress-text">
                            <span>Điểm cao nhất:</span>
                            <span>${career.score}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${career.score}%"></div>
                        </div>
                    </div>
                ` : ''}
                
                ${!career.unlocked && career.requirements ? `
                    <div class="unlock-requirements">
                        <strong><i class="fas fa-key"></i> Yêu cầu mở khóa:</strong>
                        <div class="requirements-list">
                            <div class="requirement-item ${checkRequirement(career.requirements.previousCareer) ? 'completed' : ''}">
                                <i class="fas ${checkRequirement(career.requirements.previousCareer) ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                                <span>Hoàn thành ${getCareerName(career.requirements.previousCareer)}</span>
                            </div>
                            <div class="requirement-item ${checkScore(career.requirements.minScore, career.requirements.previousCareer) ? 'completed' : ''}">
                                <i class="fas ${checkScore(career.requirements.minScore, career.requirements.previousCareer) ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                                <span>Đạt ít nhất ${career.requirements.minScore} điểm</span>
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                <button class="start-button ${career.unlocked ? '' : 'locked'}" 
                        data-career-id="${career.id}"
                        style="background: linear-gradient(135deg, ${career.color} 0%, ${career.color}99 100%);">
                    ${career.unlocked ? 
                        (career.score > 0 ? 
                            '<i class="fas fa-redo"></i> Chơi lại' : 
                            '<i class="fas fa-play"></i> Bắt đầu') : 
                        '<i class="fas fa-lock"></i> Chưa mở khóa'}
                </button>
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    setupCardInteractions();
    
    // Cập nhật quick stats
    updateQuickStats();
    
    // Kích hoạt animations cho cards
    setTimeout(() => {
        const cards = document.querySelectorAll('.career-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('animate__animated', 'animate__fadeInUp');
        });
    }, 100);
}

// Thêm hàm updateQuickStats
function updateQuickStats() {
    const unlockedCount = careers.filter(c => c.unlocked).length;
    const completedCount = careers.filter(c => c.score > 0).length;
    
    const quickUnlocked = document.getElementById('quick-unlocked');
    const quickCompleted = document.getElementById('quick-completed');
    
    if (quickUnlocked) quickUnlocked.textContent = unlockedCount;
    if (quickCompleted) quickCompleted.textContent = completedCount;
}

// Thêm hệ thống lọc
function initFilterSystem() {
    const filterHTML = `
        <div class="filters-container">
            <div class="filters-header">
                <h3><i class="fas fa-filter"></i> Lọc nghề nghiệp</h3>
                <span class="active-filters">0 bộ lọc đang hoạt động</span>
            </div>
            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">
                    <i class="fas fa-layer-group"></i> Tất cả
                </button>
                <button class="filter-btn" data-filter="unlocked">
                    <i class="fas fa-unlock"></i> Đã mở
                </button>
                <button class="filter-btn" data-filter="locked">
                    <i class="fas fa-lock"></i> Chưa mở
                </button>
                <button class="filter-btn" data-filter="easy">
                    <i class="fas fa-star"></i> Dễ
                </button>
                <button class="filter-btn" data-filter="medium">
                    <i class="fas fa-star-half-alt"></i> Trung bình
                </button>
                <button class="filter-btn" data-filter="hard">
                    <i class="fas fa-star"></i> Khó
                </button>
                <button class="filter-btn" data-filter="completed">
                    <i class="fas fa-check-circle"></i> Đã hoàn thành
                </button>
            </div>
            <div class="search-box">
                <i class="fas fa-search"></i>
                <input type="text" id="career-search" placeholder="Tìm kiếm nghề nghiệp...">
            </div>
        </div>
    `;
    
    const grid = document.getElementById('careers-grid');
    const existingFilters = document.querySelector('.filters-container');
    
    if (!existingFilters) {
        grid.insertAdjacentHTML('beforebegin', filterHTML);
        setupFilterEvents();
    }
}

// Thiết lập sự kiện cho bộ lọc
function setupFilterEvents() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('career-search');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.dataset.filter === 'all') {
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            } else {
                this.classList.toggle('active');
            }
            
            applyFilters();
            updateActiveFiltersCount();
        });
    });
    
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            applyFilters();
        });
    }
}

// Áp dụng bộ lọc
function applyFilters() {
    const activeFilters = Array.from(document.querySelectorAll('.filter-btn.active'))
        .map(btn => btn.dataset.filter);
    
    const searchTerm = document.getElementById('career-search')?.value.toLowerCase() || '';
    
    document.querySelectorAll('.career-card').forEach(card => {
        const careerId = card.dataset.careerId;
        const career = careers.find(c => c.id === careerId);
        const difficulty = card.dataset.difficulty;
        const isLocked = card.classList.contains('locked');
        const isCompleted = career?.score > 0;
        const title = career?.title.toLowerCase() || '';
        
        let show = true;
        
        // Kiểm tra search
        if (searchTerm && !title.includes(searchTerm)) {
            show = false;
        }
        
        // Kiểm tra bộ lọc
        if (show && activeFilters.length > 0 && !activeFilters.includes('all')) {
            show = activeFilters.some(filter => {
                switch(filter) {
                    case 'unlocked': return !isLocked;
                    case 'locked': return isLocked;
                    case 'easy': return difficulty === 'dễ';
                    case 'medium': return difficulty === 'trung bình';
                    case 'hard': return difficulty.includes('khó');
                    case 'completed': return isCompleted;
                    default: return true;
                }
            });
        }
        
        card.style.display = show ? 'block' : 'none';
        
        if (show) {
            card.classList.add('fade-in');
            setTimeout(() => card.classList.remove('fade-in'), 500);
        }
    });
}

// Cập nhật số bộ lọc đang hoạt động
function updateActiveFiltersCount() {
    const activeCount = document.querySelectorAll('.filter-btn.active:not([data-filter="all"])').length;
    const countElement = document.querySelector('.active-filters');
    if (countElement) {
        countElement.textContent = `${activeCount} bộ lọc đang hoạt động`;
    }
}

// Thiết lập tương tác cho card
function setupCardInteractions() {
    // Nút bắt đầu
    document.querySelectorAll('.start-button').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const careerId = this.dataset.careerId;
            const career = careers.find(c => c.id === careerId);
            
            if (career.unlocked) {
                startCareer(careerId);
            } else {
                showLockedModal(career);
            }
        });
    });
    
    // Click vào card
    document.querySelectorAll('.career-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.start-button') && !e.target.closest('.close-notification')) {
                const careerId = this.dataset.careerId;
                const career = careers.find(c => c.id === careerId);
                if (career.unlocked) {
                    startCareer(careerId);
                } else {
                    showLockedModal(career);
                }
            }
        });
    });
}

// Các hàm hỗ trợ
function checkRequirement(prevCareerId) {
    const prevCareer = careers.find(c => c.id === prevCareerId);
    return prevCareer ? prevCareer.score > 0 : false;
}

function checkScore(minScore, prevCareerId) {
    const prevCareer = careers.find(c => c.id === prevCareerId);
    return prevCareer ? prevCareer.score >= minScore : false;
}

function getCareerName(careerId) {
    const career = careers.find(c => c.id === careerId);
    return career ? career.title : 'Nghề trước';
}

function getDifficultyStars(difficulty) {
    switch(difficulty) {
        case 'Dễ': return '★☆☆☆☆';
        case 'Trung bình': return '★★☆☆☆';
        case 'Khó': return '★★★☆☆';
        case 'Rất khó': return '★★★★★';
        default: return '★★★☆☆';
    }
}

// Cập nhật thống kê
function updateStats() {
    const unlockedCount = careers.filter(c => c.unlocked).length;
    const totalCareers = careers.length;
    const completedCount = careers.filter(c => c.score > 0).length;
    const totalScore = careers.reduce((sum, career) => sum + career.score, 0);
    const avgScore = totalScore > 0 ? Math.round(totalScore / completedCount) : 0;
    
    document.getElementById('unlocked-count').textContent = unlockedCount;
    document.getElementById('total-careers').textContent = totalCareers;
    document.getElementById('completed-count').textContent = completedCount;
    document.getElementById('avg-score').textContent = `${avgScore}%`;
}

// Hiển thị modal khi chưa mở khóa
function showLockedModal(career) {
    const modal = document.getElementById('locked-modal');
    const message = document.getElementById('modal-message');
    
    if (career.requirements) {
        const prevCareer = careers.find(c => c.id === career.requirements.previousCareer);
        const progress = prevCareer ? Math.min(prevCareer.score, career.requirements.minScore) : 0;
        const percent = Math.round((progress / career.requirements.minScore) * 100);
        
        message.innerHTML = `
            <div class="modal-header">
                <i class="fas fa-lock" style="color: ${career.color}; font-size: 2em;"></i>
                <h3>${career.title}</h3>
            </div>
            <p>Bạn cần hoàn thành:</p>
            <div class="requirement-progress">
                <div class="requirement-info">
                    <span><i class="fas fa-briefcase"></i> ${prevCareer?.title || 'Nghề trước'}</span>
                    <span>${prevCareer?.score || 0}/${career.requirements.minScore} điểm</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percent}%"></div>
                </div>
                <p class="hint"><i class="fas fa-lightbulb"></i> Quay lại nghề trước để cải thiện điểm số!</p>
            </div>
        `;
    } else {
        message.textContent = 'Nghề này hiện chưa khả dụng.';
    }
    
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

// Bắt đầu chơi
// Cập nhật hàm startCareer trong career-selection.js
function startCareer(careerId) {
    console.log('Starting career:', careerId); // Debug log
    
    // Lưu career hiện tại vào localStorage và sessionStorage
    localStorage.setItem('currentCareer', careerId);
    sessionStorage.setItem('currentCareer', careerId);
    
    // Lưu thêm vào URL parameter để đảm bảo
    const gameUrl = `game.html?career=${encodeURIComponent(careerId)}`;
    
    // Hiển thị loading
    const loading = document.createElement('div');
    loading.className = 'loading-screen';
    loading.innerHTML = `
        <div class="loading-content">
            <div class="spinner"></div>
            <h3>Đang tải ${getCareerName(careerId)}...</h3>
            <p>Chuẩn bị cho một ngày làm việc đầy thử thách!</p>
        </div>
    `;
    document.body.appendChild(loading);
    
    // Chuyển hướng với delay ngắn để loading hiển thị
    setTimeout(() => {
        loading.remove();
        window.location.href = gameUrl;
    }, 800);
}

// Khởi tạo
document.addEventListener('DOMContentLoaded', function() {
    // Load progress
    loadCareerProgress();
    
    // Kiểm tra kết quả game mới
    const latestResult = localStorage.getItem('latestGameResult');
    if (latestResult) {
        const result = JSON.parse(latestResult);
        if (result.careerId && result.score) {
            updateCareerScore(result.careerId, result.score);
            localStorage.removeItem('latestGameResult');
            
            // Hiển thị kết quả vừa đạt được
            setTimeout(() => {
                const career = careers.find(c => c.id === result.careerId);
                if (career) {
                    alert(`🎉 Chúc mừng! Bạn vừa đạt được ${result.score}% trong nghề ${career.title}!`);
                }
            }, 1000);
        }
    }
    
    // Render career cards
    renderCareerCards();
    updateStats();
    
    // Setup modal
    document.getElementById('play-unlocked')?.addEventListener('click', function() {
        const unlockedCareers = careers.filter(c => c.unlocked);
        if (unlockedCareers.length > 0) {
            startCareer(unlockedCareers[0].id);
        }
    });
    
    document.getElementById('close-modal')?.addEventListener('click', function() {
        const modal = document.getElementById('locked-modal');
        modal.classList.remove('show');
        setTimeout(() => modal.style.display = 'none', 300);
    });
    
    document.getElementById('locked-modal')?.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
            setTimeout(() => this.style.display = 'none', 300);
        }
    });
    
    // Thêm hiệu ứng cho header
    const header = document.querySelector('.header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            header.style.transition = 'all 0.8s ease';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Hiệu ứng typewriter cho tiêu đề
    const title = document.querySelector('.header h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 800);
    }
});