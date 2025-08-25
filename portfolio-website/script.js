// ========================================
// PORTFOLIO WEBSITE JAVASCRIPT
// ========================================
// This file contains all interactive functionality for the portfolio website
// including mobile menu, form validation, and smooth scrolling

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Wait for DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing portfolio website scripts');
    
    // Initialize all functionality
    initializeMobileMenu();
    initializeSmoothScrolling();
    initializeFormValidation();
    initializeScrollSpy();
});

// ========================================
// MOBILE MENU FUNCTIONALITY
// ========================================

function initializeMobileMenu() {
    console.log('Initializing mobile menu...');
    
    // Get DOM elements for mobile menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // Check if elements exist (defensive programming)
    if (!hamburger || !navMenu) {
        console.error('Mobile menu elements not found');
        return;
    }
    
    // Toggle mobile menu when hamburger is clicked
    hamburger.addEventListener('click', function() {
        console.log('Hamburger menu clicked');
        
        // Toggle active class on both elements
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Log current state for debugging
        console.log('Menu active state:', navMenu.classList.contains('active'));
    });
    
    // Close mobile menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Nav link clicked - closing mobile menu');
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ========================================
// SMOOTH SCROLLING FUNCTIONALITY
// ========================================

function initializeSmoothScrolling() {
    console.log('Initializing smooth scrolling...');
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('Smooth scroll triggered for:', this.getAttribute('href'));
            
            // Prevent default anchor jump
            e.preventDefault();
            
            // Get target section from href
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calculate offset for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                console.log('Scrolled to:', targetId, 'at position:', targetPosition);
            } else {
                console.error('Target section not found:', targetId);
            }
        });
    });
}

// ========================================
// FORM VALIDATION FUNCTIONALITY
// ========================================

function initializeFormValidation() {
    console.log('Initializing form validation...');
    
    // Get the contact form
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) {
        console.error('Contact form not found');
        return;
    }
    
    // Form field configurations
    const formFields = {
        name: {
            element: document.getElementById('name'),
            errorElement: document.getElementById('name-error'),
            validate: function(value) {
                if (!value.trim()) {
                    return 'Name is required';
                }
                if (value.trim().length < 2) {
                    return 'Name must be at least 2 characters';
                }
                return null;
            }
        },
        email: {
            element: document.getElementById('email'),
            errorElement: document.getElementById('email-error'),
            validate: function(value) {
                if (!value.trim()) {
                    return 'Email is required';
                }
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    return 'Please enter a valid email address';
                }
                return null;
            }
        },
        subject: {
            element: document.getElementById('subject'),
            errorElement: document.getElementById('subject-error'),
            validate: function(value) {
                if (!value.trim()) {
                    return 'Subject is required';
                }
                return null;
            }
        },
        message: {
            element: document.getElementById('message'),
            errorElement: document.getElementById('message-error'),
            validate: function(value) {
                if (!value.trim()) {
                    return 'Message is required';
                }
                if (value.trim().length < 10) {
                    return 'Message must be at least 10 characters';
                }
                return null;
            }
        }
    };
    
    // Real-time validation on input
    Object.keys(formFields).forEach(fieldName => {
        const field = formFields[fieldName];
        
        // Validate on blur (when user leaves field)
        field.element.addEventListener('blur', function() {
            console.log('Validating field:', fieldName);
            validateField(fieldName, field.element.value, field);
        });
        
        // Clear error on input
        field.element.addEventListener('input', function() {
            clearFieldError(field);
        });
    });
    
    // Form submission handler
    contactForm.addEventListener('submit', async function(e) {
        console.log('Form submitted - starting validation...');
        
        // Prevent default form submission
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        const formData = {};
        
        Object.keys(formFields).forEach(fieldName => {
            const field = formFields[fieldName];
            const value = field.element.value;
            const error = field.validate(value);
            
            if (error) {
                showFieldError(field, error);
                isValid = false;
                console.log('Validation failed for', fieldName, ':', error);
            } else {
                formData[fieldName] = value;
                clearFieldError(field);
            }
        });
        
        if (isValid) {
            console.log('All validations passed - submitting form...');
            await submitForm(formData);
        } else {
            console.log('Form validation failed');
        }
    });
    
    // Field validation function
    function validateField(fieldName, value, field) {
        const error = field.validate(value);
        if (error) {
            showFieldError(field, error);
            return false;
        } else {
            clearFieldError(field);
            return true;
        }
    }
    
    // Show error message for a field
    function showFieldError(field, message) {
        field.errorElement.textContent = message;
        field.element.classList.add('error');
    }
    
    // Clear error message for a field
    function clearFieldError(field) {
        field.errorElement.textContent = '';
        field.element.classList.remove('error');
    }
    
    // Form submission function
    async function submitForm(formData) {
        console.log('Submitting form data:', formData);
        
        // Get form elements for loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const btnText = submitButton.querySelector('.btn-text');
        const btnLoading = submitButton.querySelector('.btn-loading');
        const formMessage = document.getElementById('form-message');
        
        // Show loading state
        submitButton.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        
        try {
            // Simulate form submission (replace with actual API call)
            console.log('Sending data to server...');
            
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Simulate success (in real app, check response status)
            const success = Math.random() > 0.1; // 90% success rate for demo
            
            if (success) {
                // Success case
                console.log('Form submitted successfully');
                showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                // Error case
                throw new Error('Failed to send message. Please try again.');
            }
            
        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage(error.message || 'Failed to send message. Please try again.', 'error');
        } finally {
            // Reset button state
            submitButton.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    }
    
    // Show form-level message
    function showFormMessage(message, type) {
        const formMessage = document.getElementById('form-message');
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.className = 'form-message';
        }, 5000);
    }
}

// ========================================
// SCROLL SPY FUNCTIONALITY
// ========================================

function initializeScrollSpy() {
    console.log('Initializing scroll spy...');
    
    // Get all sections and nav links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Throttled scroll handler for performance
    let ticking = false;
    
    function updateActiveNav() {
        if (!ticking) {
            requestAnimationFrame(function() {
                const scrollPosition = window.scrollY + 100; // Offset for navbar
                
                // Find current active section
                let currentSection = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    
                    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                        currentSection = section.getAttribute('id');
                    }
                });
                
                // Update active nav link
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSection}`) {
                        link.classList.add('active');
                    }
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    }
    
    // Add scroll listener
    window.addEventListener('scroll', updateActiveNav);
    
    console.log('Scroll spy initialized');
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ========================================
// ERROR HANDLING
// ========================================

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});
