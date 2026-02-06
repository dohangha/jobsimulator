// Hàm cập nhật điểm số cho career (có thể dùng chung)
function updateCareerScore(careerId, score) {
    // Load existing progress
    const saved = localStorage.getItem('careerProgress');
    let progress = saved ? JSON.parse(saved) : {};
    
    // Update or create career progress
    if (!progress[careerId]) {
        progress[careerId] = {
            score: 0,
            unlocked: careerId === 'content-marketing' || careerId === 'hr-specialist' // Mặc định mở 2 nghề đầu
        };
    }
    
    // Only update if new score is higher
    if (score > progress[careerId].score) {
        progress[careerId].score = score;
        
        // Check if this unlocks any other careers
        checkUnlockRequirements(progress);
        
        // Save back to localStorage
        localStorage.setItem('careerProgress', JSON.stringify(progress));
        
        return true;
    }
    
    return false;
}

// Kiểm tra unlock requirements
function checkUnlockRequirements(progress) {
    const careers = [
        {
            id: 'content-marketing',
            requirements: null,
            unlocked: true
        },
        {
            id: 'marketing-executive',
            requirements: {
                previousCareer: 'content-marketing',
                minScore: 70
            }
        },
        {
            id: 'hr-specialist',
            requirements: null,
            unlocked: true
        },
        {
            id: 'hr-manager',
            requirements: {
                previousCareer: 'hr-specialist',
                minScore: 80
            }
        }
        // Thêm các nghề khác...
    ];
    
    careers.forEach(career => {
        if (career.requirements && !progress[career.id]?.unlocked) {
            const prevCareer = progress[career.requirements.previousCareer];
            if (prevCareer && prevCareer.score >= career.requirements.minScore) {
                if (!progress[career.id]) {
                    progress[career.id] = { score: 0, unlocked: true };
                } else {
                    progress[career.id].unlocked = true;
                }
                
                // Show unlock notification
                showUnlockNotification(career.id);
            }
        }
    });
}

// Hiển thị thông báo mở khóa
function showUnlockNotification(careerId) {
    const careerNames = {
        'marketing-executive': 'Marketing Executive',
        'hr-manager': 'HR Manager',
        'business-analyst': 'Business Analyst',
        'ui-ux-designer': 'UI/UX Designer',
        'content-leader': 'Content Leader',
        'ux-ui-leader': 'UX/UI Leader',
        'product-manager': 'Product Manager',
        'digital-marketing': 'Digital Marketing',
        'growth-hacker': 'Growth Hacker',
        'ceo': 'CEO'
    };
    
    const notification = document.createElement('div');
    notification.className = 'unlock-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-unlock-alt"></i>
            <div>
                <h4>🎉 Nghề mới đã mở khóa!</h4>
                <p><strong>${careerNames[careerId] || careerId}</strong> đã sẵn sàng để thử thách!</p>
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

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { updateCareerScore, checkUnlockRequirements };
}