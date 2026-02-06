// game-loader.js - Central game loading system
class GameLoader {
    constructor() {
        this.currentCareer = null;
        this.gameInstances = {};
    }
    
    // Xác định career hiện tại
    determineCareer() {
        // Check URL parameter first
        const urlParams = new URLSearchParams(window.location.search);
        const urlCareer = urlParams.get('career');
        
        // Check sessionStorage
        const sessionCareer = sessionStorage.getItem('currentCareer');
        
        // Check localStorage
        const localCareer = localStorage.getItem('currentCareer');
        
        // Determine career
        this.currentCareer = urlCareer || sessionCareer || localCareer || 'content-marketing';
        console.log('Determined career:', this.currentCareer);
        
        return this.currentCareer;
    }
    
    // Load game configuration
    async loadGameConfig() {
        const career = this.determineCareer();
        
        const configs = {
            'content-marketing': {
                dataFile: 'game-data.js',
                logicFile: 'game-logic.js',
                initFunction: 'initGame',
                storageKey: 'gameProgress',
                title: 'Content Marketing',
                icon: 'fas fa-pen-fancy',
                color: '#4F46E5'
            },
            'hr-specialist': {
                dataFile: 'game-data-hr.js',
                logicFile: 'game-logic-hr.js',
                initFunction: 'initGameHR',
                storageKey: 'gameProgressHR',
                title: 'HR Specialist',
                icon: 'fas fa-users',
                color: '#EC4899'
            }
            // Thêm các nghề khác ở đây
        };
        
        return configs[career] || configs['content-marketing'];
    }
    
    // Load script
    loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.body.appendChild(script);
        });
    }
    
    // Initialize game
    async initialize() {
        try {
            console.log('Starting game initialization...');
            
            // Load config
            const config = await this.loadGameConfig();
            console.log('Game config:', config);
            
            // Update UI
            this.updateUI(config);
            
            // Load game data
            console.log('Loading game data:', config.dataFile);
            await this.loadScript(config.dataFile);
            
            // Load game logic
            console.log('Loading game logic:', config.logicFile);
            await this.loadScript(config.logicFile);
            
            // Load game UI
            console.log('Loading game UI...');
            await this.loadScript('game-ui.js');
            
            // Initialize game
            console.log('Initializing game with function:', config.initFunction);
            this.initializeGame(config);
            
        } catch (error) {
            console.error('Game initialization failed:', error);
            this.handleError();
        }
    }
    
    // Initialize specific game
    initializeGame(config) {
        // Wait a bit to ensure scripts are loaded
        setTimeout(() => {
            if (config.initFunction === 'initGameHR' && typeof initGameHR === 'function') {
                console.log('Calling initGameHR...');
                initGameHR();
            } else if (config.initFunction === 'initGame' && typeof initGame === 'function') {
                console.log('Calling initGame...');
                initGame();
            } else {
                console.error('Init function not found:', config.initFunction);
                // Try to call any available init function
                if (typeof initGameHR === 'function') {
                    initGameHR();
                } else if (typeof initGame === 'function') {
                    initGame();
                }
            }
        }, 100);
    }
    
    // Update UI based on career
    updateUI(config) {
        // Update page title
        document.title = `${config.title} Simulator - Career Simulator Pro`;
        
        // Update career badge if exists
        const careerBadge = document.querySelector('.current-career-info .career-badge');
        if (careerBadge) {
            careerBadge.querySelector('i').className = config.icon;
            careerBadge.querySelector('h3').textContent = config.title;
            
            // Update difficulty
            const difficulty = config.title === 'HR Specialist' ? 'Dễ' : 'Dễ';
            careerBadge.querySelector('.difficulty-tag').textContent = difficulty;
            careerBadge.querySelector('.difficulty-tag').className = `difficulty-tag ${difficulty.toLowerCase()}`;
        }
    }
    
    // Handle loading errors
    handleError() {
        // Show error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'game-error';
        errorDiv.innerHTML = `
            <div class="error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Lỗi tải game</h3>
                <p>Không thể tải trò chơi. Vui lòng thử lại.</p>
                <button onclick="window.location.href='index.html'" class="btn btn-primary">
                    <i class="fas fa-home"></i> Về trang chủ
                </button>
            </div>
        `;
        document.body.appendChild(errorDiv);
    }
}

// Khởi tạo và chạy game loader
document.addEventListener('DOMContentLoaded', function() {
    const gameLoader = new GameLoader();
    gameLoader.initialize();
});