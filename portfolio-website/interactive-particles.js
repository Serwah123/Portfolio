// ========================================
// INTERACTIVE PARTICLE BACKGROUND
// ========================================
// Creates floating particles that respond to mouse movement
// Perfect for portfolio websites - adds subtle interactivity

// Particle configuration
const particleConfig = {
    particleCount: 50,
    particleColor: 'rgba(255, 255, 255, 0.5)',
    particleSize: 2,
    particleSpeed: 0.5,
    connectionDistance: 100,
    connectionColor: 'rgba(255, 255, 255, 0.2)',
    mouseInteraction: true
};

// Initialize particle system
function initializeParticles() {
    console.log('Initializing interactive particle system...');
    
    // Create canvas for particles
    createParticleCanvas();
    
    // Start particle animation
    startParticleAnimation();
}

// Create canvas element for particles
function createParticleCanvas() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '2';
    
    // Set canvas dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Add to hero section
    heroSection.appendChild(canvas);
    
    // Handle window resize
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Start particle animation
function startParticleAnimation() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0;
    let mouseY = 0;
    
    // Initialize particles
    for (let i = 0; i < particleConfig.particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * particleConfig.particleSpeed,
            vy: (Math.random() - 0.5) * particleConfig.particleSpeed,
            size: Math.random() * particleConfig.particleSize + 1
        });
    }
    
    // Track mouse position
    if (particleConfig.mouseInteraction) {
        canvas.addEventListener('mousemove', function(e) {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        });
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            
            // Mouse interaction
            if (particleConfig.mouseInteraction) {
                const dx = mouseX - particle.x;
                const dy = mouseY - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    particle.vx += dx * 0.0001;
                    particle.vy += dy * 0.0001;
                }
            }
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particleConfig.particleColor;
            ctx.fill();
        });
        
        // Draw connections between nearby particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < particleConfig.connectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = particleConfig.connectionColor;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Initialize particles when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    console.log('Interactive particle system initialized!');
});

// ========================================
// CUSTOMIZATION OPTIONS
// ========================================
// You can customize the particle system by modifying particleConfig:
//
// particleConfig.particleCount = 100;        // More particles
// particleConfig.particleColor = '#6366f1';   // Different color
// particleConfig.particleSize = 5;           // Larger particles
// particleConfig.connectionDistance = 150;     // Longer connections
