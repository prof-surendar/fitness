// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for CTA buttons
document.querySelectorAll('.cta-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        if (button.textContent.includes('Start Your Journey') || button.textContent.includes('Join Now')) {
            e.preventDefault();
            // Scroll to contact section or redirect to contact page
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
                window.location.href = 'contact.html';
            }
        }
        if (button.textContent.includes('Schedule Tour')) {
            e.preventDefault();
            alert('Thank you for your interest! Please call us at +91 1234567890 to schedule your tour.');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const interest = formData.get('interest');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !interest || !message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Simulate form submission
        alert(`Thank you, ${name}! Your message has been received. We'll contact you at ${email} within 24 hours.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Gallery Image Hover Effects
document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.05)';
    });
    
    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});

// Feature Cards Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and facility cards
document.querySelectorAll('.feature-card, .facility').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#1a1a1a';
        navbar.style.backdropFilter = 'none';
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});