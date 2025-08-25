// ========================================
// SLIDESHOW FUNCTIONALITY - ADDITIONAL FEATURE
// ========================================

// Slideshow configuration
const slideshowConfig = {
    images: [
        'https://picsum.photos/1920/1080?random=1',
        'https://picsum.photos/1920/1080?random=2',
        'https://picsum.photos/1920/1080?random=3'
    ],
    transitionDuration: 4000, // 4 seconds
    fadeDuration: 1000 // 1 second fade transition
};

// Initialize slideshow
function initializeSlideshow() {
    console.log('Initializing slideshow...');
    
    // Create slideshow HTML if it doesn't exist
    createSlideshowHTML();
    
    // Start slideshow
    startSlideshow();
}

// Create slideshow HTML structure
function createSlideshowHTML() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    // Create slideshow container
    const slideshowContainer = document.createElement('div');
    slideshowContainer.className = 'slideshow-container';
    
    // Create slideshow
    const slideshow = document.createElement('div');
    slideshow.className = 'slideshow';
    
    // Create slides
    slideshowConfig.images.forEach((src, index) => {
        const slide = document.createElement('div');
        slide.className = 'slide' + (index === 0 ? ' active' : '');
        
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Portfolio Image ${index + 1}`;
        
        slide.appendChild(img);
        slideshow.appendChild(slide);
    });
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'slideshow-overlay';
    
    // Append to hero section
    slideshowContainer.appendChild(slideshow);
    slideshowContainer.appendChild(overlay);
    
    // Insert at the beginning of hero section
    heroSection.insertBefore(slideshowContainer, heroSection.firstChild);
}

// Start slideshow with automatic transitions
function startSlideshow() {
    const slides = document.querySelectorAll('.slide');
    if (!slides.length) return;
    
    let currentSlide = 0;
    
    // Function to show next slide
    function showNextSlide() {
        // Hide current slide
        slides[currentSlide].classList.remove('active');
        
        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Show new slide
        slides[currentSlide].classList.add('active');
        
        console.log('Slideshow transitioned to slide:', currentSlide + 1);
    }
    
    // Start automatic slideshow
    setInterval(showNextSlide, slideshowConfig.transitionDuration);
    
    console.log('Slideshow started with 4-second intervals');
}

// Initialize slideshow when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load slideshow styles
    const slideshowStyles = document.createElement('link');
    slideshowStyles.rel = 'stylesheet';
    slideshowStyles.href = 'slideshow-styles.css';
    document.head.appendChild(slideshowStyles);
    
    // Initialize slideshow
    initializeSlideshow();
});
