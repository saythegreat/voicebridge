document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, observerOptions);

    // Elements to animate on scroll
    const animatedElements = document.querySelectorAll('.slide-right, .slide-left, .feature-card, .use-case-item, .step-card');
    
    // Add initial styles for staggered fade-up if they don't have specific slide classes
    animatedElements.forEach((el, index) => {
        if (!el.classList.contains('slide-right') && !el.classList.contains('slide-left')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s ease ${index % 4 * 0.1}s`;
            
            // Add a class that sets visible state for these generic elements
            el.classList.add('fade-up-element');
        }
        observer.observe(el);
    });

    // Specific handler for fade-up elements
    const fadeUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.classList.contains('fade-up-element')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up-element').forEach(el => {
        fadeUpObserver.observe(el);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mic button interaction simulation
    const micButton = document.querySelector('.mic-button');
    if (micButton) {
        micButton.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                this.style.boxShadow = '0 0 30px rgba(255, 71, 87, 0.6)';
                this.querySelector('svg').style.stroke = '#ff4757';
                document.querySelector('.status-indicator').textContent = 'Listening...';
                document.querySelector('.status-indicator').style.color = '#ff4757';
                // Update indicator dot
                const style = document.createElement('style');
                style.id = 'dynamic-status-style';
                style.innerHTML = `
                    .status-indicator::before {
                        background: #ff4757;
                        box-shadow: 0 0 10px #ff4757;
                    }
                `;
                document.head.appendChild(style);
            } else {
                this.style.boxShadow = '';
                this.querySelector('svg').style.stroke = 'currentColor';
                document.querySelector('.status-indicator').textContent = 'Connected to AI';
                document.querySelector('.status-indicator').style.color = 'var(--accent-blue)';
                
                const dynamicStyle = document.getElementById('dynamic-status-style');
                if (dynamicStyle) dynamicStyle.remove();
            }
        });
    }
});
