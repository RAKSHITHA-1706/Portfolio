// Portfolio Navigation and Interactions
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    const mainContainer = document.querySelector('.main-container');
    let currentSection = 0;
    let isScrolling = false;

    // Navigation functionality
    navItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            if (isScrolling) return;
            
            currentSection = index;
            updateNavigation();
            scrollToSection(index);
        });
    });

    // Update navigation active state
    function updateNavigation() {
        navItems.forEach((item, index) => {
            item.classList.toggle('active', index === currentSection);
        });
    }

    // Scroll to specific section
    function scrollToSection(index) {
        isScrolling = true;
        const translateX = -index * 100;
        mainContainer.style.transform = `translateX(${translateX}vw)`;
        
        // Update active section
        sections.forEach((section, i) => {
            section.classList.toggle('active', i === index);
        });

        setTimeout(() => {
            isScrolling = false;
        }, 800);
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (isScrolling) return;

        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                if (currentSection > 0) {
                    currentSection--;
                    updateNavigation();
                    scrollToSection(currentSection);
                }
                break;
            case 'ArrowRight':
                e.preventDefault();
                if (currentSection < sections.length - 1) {
                    currentSection++;
                    updateNavigation();
                    scrollToSection(currentSection);
                }
                break;
            case 'Home':
                e.preventDefault();
                currentSection = 0;
                updateNavigation();
                scrollToSection(currentSection);
                break;
            case 'End':
                e.preventDefault();
                currentSection = sections.length - 1;
                updateNavigation();
                scrollToSection(currentSection);
                break;
        }
    });

    // Touch/swipe support for mobile
    let startX = 0;
    let startY = 0;
    let isTouch = false;

    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isTouch = true;
    });

    document.addEventListener('touchmove', (e) => {
        if (!isTouch || isScrolling) return;
        
        const currentX = e.touches[0].clientX;
        const currentY = e.touches[0].clientY;
        const diffX = startX - currentX;
        const diffY = startY - currentY;

        // Only handle horizontal swipes
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            e.preventDefault();
            
            if (diffX > 0 && currentSection < sections.length - 1) {
                // Swipe left - next section
                currentSection++;
                updateNavigation();
                scrollToSection(currentSection);
            } else if (diffX < 0 && currentSection > 0) {
                // Swipe right - previous section
                currentSection--;
                updateNavigation();
                scrollToSection(currentSection);
            }
            
            isTouch = false;
        }
    });

    // Mouse wheel navigation
    document.addEventListener('wheel', (e) => {
        if (isScrolling) return;
        
        e.preventDefault();
        
        if (e.deltaY > 0 && currentSection < sections.length - 1) {
            // Scroll down - next section
            currentSection++;
            updateNavigation();
            scrollToSection(currentSection);
        } else if (e.deltaY < 0 && currentSection > 0) {
            // Scroll up - previous section
            currentSection--;
            updateNavigation();
            scrollToSection(currentSection);
        }
    }, { passive: false });

    // Contact form handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
        });
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 25px',
            borderRadius: '10px',
            color: '#ffffff',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px',
            wordWrap: 'break-word'
        });
        
        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        } else if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, #f44336, #d32f2f)';
        } else {
            notification.style.background = 'linear-gradient(135deg, #78dbff, #ff77c6)';
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    // CTA button functionality
    const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const buttonText = button.textContent.trim();
            
            if (buttonText.includes('LinkedIn')) {
                // Open LinkedIn profile (replace with actual URL)
                window.open('https://www.linkedin.com/in/rakshitha-velmurugan-871397329', '_blank');
            } else if (buttonText.includes('Explore Projects')) {
                // Navigate to projects section
                currentSection = 2; // Projects section index
                updateNavigation();
                scrollToSection(currentSection);
            }
        });
    });

    // Social links functionality
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const linkText = link.textContent.trim();
            
            if (linkText.includes('LinkedIn')) {
                window.open('https://www.linkedin.com/in/rakshitha-velmurugan-871397329', '_blank');
            } else if (linkText.includes('GitHub')) {
                window.open('https://github.com/RAKSHITHA-1706', '_blank');
            }
        });
    });

    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-fill');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const level = skillBar.getAttribute('data-level');
                
                // Animate the skill bar
                setTimeout(() => {
                    skillBar.style.width = skillBar.style.width || 
                        (level === 'medium' ? '70%' : 
                         level === 'intermediate' ? '60%' : 
                         level === 'advanced' ? '85%' : '50%');
                }, 200);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // Parallax effect for crystals
    const crystals = document.querySelectorAll('.crystal, .crystal-small');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        crystals.forEach((crystal, index) => {
            const speed = (index + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 20;
            const y = (mouseY - 0.5) * speed * 20;
            
            crystal.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // Initialize first section as active
    updateNavigation();
    scrollToSection(0);

    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Performance optimization: Debounce scroll events
    let scrollTimeout;
    const originalAddEventListener = EventTarget.prototype.addEventListener;
    
    EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (type === 'scroll' || type === 'wheel') {
            const debouncedListener = function(...args) {
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => listener.apply(this, args), 16);
            };
            return originalAddEventListener.call(this, type, debouncedListener, options);
        }
        return originalAddEventListener.call(this, type, listener, options);
    };
});

// Utility functions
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

// Smooth scrolling polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScrollPolyfill = () => {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    };
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', smoothScrollPolyfill);
    } else {
        smoothScrollPolyfill();
    }
}
