// Mobile Navigation Toggle
function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        // Toggle active class for navigation links
        navLinks.classList.toggle('active');
        // Toggle active class for hamburger menu
        hamburger.classList.toggle('active');
    });
}

// Smooth Scrolling for Navigation Links
function addSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default link behavior
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                // Scroll smoothly to the target element
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize smooth scrolling
addSmoothScroll();

// Add Hover Effects to Project Cards
function addProjectCardEffects() {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Move card up and make it slightly bigger
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            // Reset card position and size
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add Hover Effects to Skill Tags
function addSkillTagEffects() {
    const tags = document.querySelectorAll('.tech-tag');
    
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            // Move tag up slightly
            tag.style.transform = 'translateY(-2px)';
            // Add a subtle shadow
            tag.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.2)';
        });
        
        tag.addEventListener('mouseleave', () => {
            // Reset tag position and remove shadow
            tag.style.transform = 'translateY(0)';
            tag.style.boxShadow = 'none';
        });
    });
}

// Initialize all functions when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu
    toggleMobileMenu();
    
    // Initialize smooth scrolling
    addSmoothScroll();
    
    // Initialize project card effects
    addProjectCardEffects();
    
    // Initialize skill tag effects
    addSkillTagEffects();
    
    // Initialize AOS animations
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out'
    });
    
    // Initialize skills animation
    animateSkills();
    
    // Initialize navbar background change
    changeNavbarBackground();
    
    // Show content after everything is loaded
    document.body.style.opacity = '1';
});

// Skills Animation (This uses AOS library which is already included in your HTML)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out'
});

// Skills Progress Bars Animation
function animateSkills() {
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBars = entry.target.querySelectorAll('.skill-level');
                skillBars.forEach(bar => {
                    // Set the width of each skill bar based on its data-level attribute
                    bar.style.width = bar.getAttribute('data-level');
                });
            }
        });
    }, observerOptions);

    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// Call the skills animation function
animateSkills();

// Navbar Background Change on Scroll
function changeNavbarBackground() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        // Change navbar background when scrolling
        navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
    });
}

// Initialize navbar background change
changeNavbarBackground();

// Add Typing Effect to Hero Title
function addTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let index = 0;

        function type() {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(type, 100);
            }
        }

        type();
    }
}

// Add Loading Animation
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 1s ease-in';
setTimeout(() => {
    document.body.style.opacity = '1';
}, 1000);

// Add smooth scrolling to all links
const scrollLinks = document.querySelectorAll('a[href^="#"]:not(.project-btn)');
scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Project Card Hover Effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Skills Animation
const skills = document.querySelectorAll('.skill-tag');
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

skills.forEach(skill => {
    skill.style.opacity = '0';
    skill.style.transform = 'translateY(20px)';
    skill.style.transition = 'all 0.5s ease-out';
    observer.observe(skill);
});

// Add scroll animation to sections
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => sectionObserver.observe(section));

scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation to hero buttons
const heroButtons = document.querySelectorAll('.hero-buttons .btn');
heroButtons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.05)';
    });
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
});

// Add animation to social icons
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.2)';
    });
    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'scale(1)';
    });
});
