// Confetti Animation for Results Page

const Confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    confettiColors: ['#4F46E5', '#7C3AED', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#EC4899'],
    
    init: function() {
        this.canvas = document.getElementById('confetti-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        
        window.addEventListener('resize', () => this.resizeCanvas());
    },
    
    resizeCanvas: function() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },
    
    createParticle: function() {
        return {
            x: Math.random() * this.canvas.width,
            y: -10,
            size: Math.random() * 15 + 5,
            speedX: Math.random() * 6 - 3,
            speedY: Math.random() * 3 + 2,
            color: this.confettiColors[Math.floor(Math.random() * this.confettiColors.length)],
            shape: Math.random() > 0.5 ? 'circle' : 'rectangle',
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        };
    },
    
    start: function() {
        // Create initial particles
        for (let i = 0; i < 150; i++) {
            this.particles.push(this.createParticle());
        }
        
        // Animation loop
        this.animate();
        
        // Keep adding particles
        this.interval = setInterval(() => {
            if (this.particles.length < 300) {
                this.particles.push(this.createParticle());
            }
        }, 300);
    },
    
    stop: function() {
        clearInterval(this.interval);
        setTimeout(() => {
            this.particles = [];
        }, 2000);
    },
    
    animate: function() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            
            // Update position
            p.x += p.speedX;
            p.y += p.speedY;
            p.rotation += p.rotationSpeed;
            
            // Add gravity
            p.speedY += 0.05;
            
            // Add wind
            p.speedX += Math.sin(p.y * 0.01) * 0.1;
            
            // Draw particle
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation * Math.PI / 180);
            this.ctx.fillStyle = p.color;
            
            if (p.shape === 'circle') {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            } else {
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            }
            
            this.ctx.restore();
            
            // Remove if off screen
            if (p.y > this.canvas.height + 100 || p.x < -100 || p.x > this.canvas.width + 100) {
                this.particles.splice(i, 1);
                i--;
            }
        }
        
        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.animate());
        }
    }
};

// Initialize and start confetti
function startConfetti() {
    Confetti.init();
    Confetti.start();
}

function stopConfetti() {
    Confetti.stop();
}

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { startConfetti, stopConfetti };
}