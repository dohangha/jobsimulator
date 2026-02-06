// Process and display results
document.addEventListener('DOMContentLoaded', function() {
    // Get result from localStorage
    const result = localStorage.getItem('latestGameResult');
    
    if (!result) {
        // No result found, redirect to home
        window.location.href = 'index.html';
        return;
    }
    
    const gameResult = JSON.parse(result);
    displayResults(gameResult);
});

function displayResults(result) {
    // Calculate final score
    const finalScore = result.score || 0;
    
    // Display final score
    document.getElementById('final-score').textContent = `${finalScore}%`;
    
    // Score message
    const scoreMessage = document.getElementById('score-message');
    if (finalScore >= 90) {
        scoreMessage.textContent = '🎉 Xuất sắc! Bạn có tố chất Content Marketing!';
    } else if (finalScore >= 70) {
        scoreMessage.textContent = '👍 Rất tốt! Bạn có tiềm năng trong ngành này.';
    } else if (finalScore >= 50) {
        scoreMessage.textContent = '👌 Khá tốt! Cần thêm một chút kinh nghiệm.';
    } else {
        scoreMessage.textContent = '📚 Cần học hỏi thêm! Đừng nản lòng!';
    }
    
    // Display skills
    const skillsList = document.getElementById('skills-list');
    if (result.skills) {
        Object.entries(result.skills).forEach(([skill, data]) => {
            const skillDiv = document.createElement('div');
            skillDiv.className = 'skill-result';
            
            const score = data.score || 0;
            const percentage = (score / data.max) * 100;
            
            skillDiv.innerHTML = `
                <div class="skill-name">
                    <span>${getSkillName(skill)}</span>
                    <span>${Math.round(percentage)}%</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-fill" style="width: ${percentage}%"></div>
                </div>
            `;
            
            skillsList.appendChild(skillDiv);
        });
    }
    
    // Determine career profile
    const profile = determineCareerProfile(result.skills);
    document.getElementById('career-profile').innerHTML = `
        <h4>${profile.name}</h4>
        <p>${profile.description}</p>
        <p><strong>Độ phù hợp:</strong> ${profile.matchScore}%</p>
    `;
    
    // Display career match
    const careerMatch = document.getElementById('career-match');
    careerMatch.innerHTML = `
        <h3><i class="fas fa-check-circle"></i> Phù hợp với: Content Marketing</h3>
        <p>Điểm phù hợp nghề nghiệp: <strong>${finalScore}%</strong></p>
        <div class="match-badge">${getCareerLevel(finalScore)}</div>
    `;
    
    // Display recommendations
    const recommendations = document.getElementById('recommendations');
    recommendations.innerHTML = `
        <h4><i class="fas fa-lightbulb"></i> Đề xuất phát triển</h4>
        <ul>
            ${getRecommendations(result.skills).map(rec => `<li>${rec}</li>`).join('')}
        </ul>
        ${finalScore >= 70 ? `
            <p style="margin-top: 10px; font-weight: bold;">
                🎉 Chúc mừng! Bạn đã đủ điểm để mở khóa nghề Marketing Executive!
            </p>
        ` : ''}
    `;
}

function getSkillName(skillKey) {
    const skillNames = {
        creativity: 'Sáng tạo',
        analysis: 'Phân tích',
        audience: 'Hiểu khách hàng',
        seo: 'SEO',
        communication: 'Giao tiếp',
        strategy: 'Chiến lược'
    };
    return skillNames[skillKey] || skillKey;
}

function determineCareerProfile(skills) {
    // Calculate average skill score
    const skillValues = Object.values(skills || {}).map(s => s.score || 0);
    const avgScore = skillValues.length > 0 
        ? skillValues.reduce((a, b) => a + b) / skillValues.length 
        : 0;
    
    // Determine profile based on highest skills
    if (skills) {
        const topSkills = Object.entries(skills)
            .sort((a, b) => (b[1].score || 0) - (a[1].score || 0))
            .slice(0, 2)
            .map(([skill]) => skill);
        
        if (topSkills.includes('creativity') && topSkills.includes('communication')) {
            return {
                name: 'The Creative Storyteller',
                description: 'Bạn giỏi sáng tạo và truyền tải câu chuyện thương hiệu.',
                matchScore: Math.round(avgScore)
            };
        } else if (topSkills.includes('analysis') && topSkills.includes('strategy')) {
            return {
                name: 'The Data-Driven Strategist',
                description: 'Bạn đưa ra quyết định dựa trên dữ liệu và chiến lược.',
                matchScore: Math.round(avgScore)
            };
        }
    }
    
    return {
        name: 'The Versatile Marketer',
        description: 'Bạn có kỹ năng cân bằng và đa năng trong marketing.',
        matchScore: Math.round(avgScore)
    };
}

function getCareerLevel(score) {
    if (score >= 90) return 'Expert Level';
    if (score >= 70) return 'Advanced Level';
    if (score >= 50) return 'Intermediate Level';
    return 'Beginner Level';
}

function getRecommendations(skills) {
    const recommendations = [];
    
    if (skills) {
        // Find lowest skill
        const lowestSkill = Object.entries(skills)
            .sort((a, b) => (a[1].score || 0) - (b[1].score || 0))
            [0];
        
        if (lowestSkill) {
            const [skillKey] = lowestSkill;
            const skillName = getSkillName(skillKey);
            recommendations.push(`Cải thiện kỹ năng ${skillName.toLowerCase()}`);
        }
        
        // General recommendations
        recommendations.push('Thực hành viết blog thường xuyên');
        recommendations.push('Học thêm về SEO và analytics');
        recommendations.push('Tham gia các khóa học content marketing online');
        
        // High score recommendation
        const avgScore = Object.values(skills).reduce((sum, s) => sum + (s.score || 0), 0) 
            / Object.keys(skills).length;
        
        if (avgScore >= 70) {
            recommendations.push('Thử sức với vai trò Content Strategist');
        }
    }
    
    return recommendations;
}