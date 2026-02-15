// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow on scroll
    if (currentScroll > 50) {
        nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe all project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('animate-on-scroll');
    observer.observe(card);
});

// Observe skill categories
document.querySelectorAll('.skill-category').forEach(category => {
    category.classList.add('animate-on-scroll');
    observer.observe(category);
});

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.classList.add('animate-on-scroll');
    observer.observe(card);
});

// ============================================
// SKILL BAR ANIMATION
// ============================================

const skillBarsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach((bar, index) => {
                setTimeout(() => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 50);
                }, index * 100);
            });
            skillBarsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-category').forEach(category => {
    skillBarsObserver.observe(category);
});

// ============================================
// ACTIVE NAV LINK
// ============================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// STATS COUNTER ANIMATION
// ============================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const hasPercent = text.includes('%');
                const hasPlus = text.includes('+');
                const number = parseInt(text.replace(/\D/g, ''));
                
                stat.textContent = '0';
                setTimeout(() => {
                    let current = 0;
                    const increment = number / 60;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            stat.textContent = (hasPlus ? '+' : '') + number + (hasPercent ? '%' : '');
                            clearInterval(timer);
                        } else {
                            stat.textContent = (hasPlus ? '+' : '') + Math.floor(current) + (hasPercent ? '%' : '');
                        }
                    }, 30);
                }, 200);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ============================================
// CODE SNIPPET TYPING EFFECT
// ============================================

const codeContent = document.querySelector('.code-content code');
if (codeContent) {
    const originalText = codeContent.textContent;
    let index = 0;
    
    function typeCode() {
        if (index < originalText.length) {
            codeContent.textContent = originalText.substring(0, index + 1);
            index++;
            setTimeout(typeCode, 20);
        }
    }
    
    const codeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                codeContent.textContent = '';
                index = 0;
                setTimeout(typeCode, 500);
                codeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    codeObserver.observe(document.querySelector('.code-snippet'));
}

// ============================================
// MOBILE MENU (if needed in future)
// ============================================

// Placeholder for mobile menu functionality
// Can be expanded based on requirements

// ============================================
// CURSOR CUSTOM (optional enhancement)
// ============================================

// Optional: Add custom cursor effects for desktop
if (window.innerWidth > 1024) {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
        });
    });
}

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Lazy load images (if any are added later)
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c💼 Mônica Ovando - Portfolio', 'color: #e94560; font-size: 20px; font-weight: bold;');
console.log('%c🚀 Desenvolvido com HTML, CSS e JavaScript', 'color: #1a1a2e; font-size: 14px;');
console.log('%c📧 Especialista em Email Marketing & Salesforce Marketing Cloud', 'color: #0f3460; font-size: 12px;');

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio carregado com sucesso! ✨');
    
    // Add loaded class to body for any CSS transitions
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});
