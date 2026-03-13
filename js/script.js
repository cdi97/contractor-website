// Simple scroll animation
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .portfolio-grid img, .blog-card, .about-text, .about-image, .feature-card, .stat-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set initial state
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.service-card, .portfolio-grid img, .blog-card, .about-text, .about-image, .feature-card, .stat-item');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger initial animation
    setTimeout(animateOnScroll, 100);
});

// Run animation on scroll
window.addEventListener('scroll', animateOnScroll);

console.log('Demo Kontraktor Website - Simple Version loaded!');
