// ========================================
// INTERACTIVE TYPING ANIMATION FEATURE
// ========================================
// This adds a typewriter effect to the hero section that visitors can interact with
// Features: Customizable text, speed control, and interactive restart

// Configuration for the typing animation
const typingConfig = {
    // Array of texts to type out - you can add more or change these!
    texts: [
        "Full Stack Web Developer",
        "UI/UX Designer", 
        "Problem Solver",
        "Creative Thinker"
    ],
    // Typing speed in milliseconds
    typingSpeed: 100,
    // Deleting speed in milliseconds  
    deletingSpeed: 50,
    // Pause between texts in milliseconds
    pauseDuration: 2000
};

// Initialize typing animation
function initializeTypingAnimation() {
    console.log('Initializing interactive typing animation...');
    
    // Create typing animation HTML structure
    createTypingHTML();
    
    // Start the animation
    startTypingAnimation();
    
    // Add interactive restart functionality
    addInteractiveFeatures();
}

// Create the typing animation HTML
function createTypingHTML() {
    const heroContent = document.querySelector('.hero-content');
    if (!heroContent) return;
    
    // Find the subtitle element
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;
    
    // Create typing container
    const typingContainer = document.createElement('div');
    typingContainer.className = 'typing-container';
    typingContainer.innerHTML = `
        <p class="typing-text">
            <span class="typing-prefix">I am a </span>
            <span class="typing-content" id="typing-content"></span>
            <span class="typing-cursor" id="typing-cursor">|</span>
        </p>
    `;
    
    // Replace the existing subtitle with typing animation
    subtitle.style.display = 'none';
    heroContent.insertBefore(typingContainer, heroContent.children[1]);
}

// Start the typing animation
function startTypingAnimation() {
    const typingContent = document.getElementById('typing-content');
    const cursor = document.getElementById('typing-cursor');
    
    if (!typingContent || !cursor) return;
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeText() {
        const currentText = typingConfig.texts[textIndex];
        
        if (isDeleting) {
            // Deleting text
            typingContent.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Typing text
            typingContent.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // Calculate delay based on current action
        let delay = isDeleting ? typingConfig.deletingSpeed : typingConfig.typingSpeed;
        
        // Check if word is complete
        if (!isDeleting && charIndex === currentText.length) {
            // Pause at the end of typing
            delay = typingConfig.pauseDuration;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next text
            isDeleting = false;
            textIndex = (textIndex + 1) % typingConfig.texts.length;
            delay = 500; // Brief pause before typing next text
        }
        
        // Continue animation
        setTimeout(typeText, delay);
    }
    
    // Start the animation
    typeText();
}

// Add interactive features for user engagement
function addInteractiveFeatures() {
    const typingContainer = document.querySelector('.typing-container');
    if (!typingContainer) return;
    
    // Add hover effect to pause animation
    typingContainer.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    typingContainer.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Add click to restart animation
    typingContainer.addEventListener('click', function() {
        console.log('Restarting typing animation...');
        
        // Reset animation by re-initializing
        const typingContent = document.getElementById('typing-content');
        if (typingContent) {
            typingContent.textContent = '';
            // Restart will happen naturally in the typeText function
        }
        
        // Visual feedback
        this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        setTimeout(() => {
            this.style.backgroundColor = 'transparent';
        }, 200);
    });
    
    // Add keyboard shortcut (spacebar) to restart
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            typingContainer.click();
        }
    });
}

// Add custom CSS for the typing animation
function addTypingStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* ========================================
           TYPING ANIMATION STYLES
           ======================================== */
        
        .typing-container {
            margin: 1rem 0;
            cursor: pointer;
            user-select: none;
            transition: all 0.3s ease;
        }
        
        .typing-text {
            font-size: 1.5rem;
            color: white;
            margin: 0;
            padding: 0.5rem 1rem;
            border-radius: 25px;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            display: inline-block;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .typing-prefix {
            color: rgba(255, 255, 255, 0.8);
        }
        
        .typing-content {
            color: #ffd700;
            font-weight: 600;
        }
        
        .typing-cursor {
            color: #ffd700;
            animation: blink 1s infinite;
        }
        
        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
        
        /* Hover effect for interactivity */
        .typing-container:hover {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 25px;
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
            .typing-text {
                font-size: 1.25rem;
            }
        }
        
        @media (max-width: 480px) {
            .typing-text {
                font-size: 1.1rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add styles first
    addTypingStyles();
    
    // Initialize typing animation
    initializeTypingAnimation();
    
    console.log('Interactive typing animation initialized successfully!');
});

// ========================================
// CUSTOMIZATION OPTIONS
// ========================================
// You can easily customize this by modifying the typingConfig object:
// 
// typingConfig.texts = ["Your text 1", "Your text 2", "Your text 3"];
// typingConfig.typingSpeed = 50;  // Faster typing
// typingConfig.deletingSpeed = 30; // Faster deleting
// typingConfig.pauseDuration = 3000; // Longer pause between texts
