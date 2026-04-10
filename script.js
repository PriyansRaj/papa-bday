// ========================================
// Birthday Website JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initFloatingHearts();
    initScrollAnimations();
    initTypingAnimation();
    initSurpriseButton();
    initMusicToggle();
    initSmoothScroll();
});

// ========================================
// Floating Hearts Animation
// ========================================
function initFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['❤️', '💖', '💕', '💗', '💝', '🤍', '✨'];

    // Create initial hearts
    for (let i = 0; i < 15; i++) {
        createHeart(container, hearts, i * 1);
    }

    // Continuously create new hearts
    setInterval(() => {
        createHeart(container, hearts, 0);
    }, 800);
}

function createHeart(container, hearts, delay) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = delay + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
    container.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 20000);
}

// ========================================
// Scroll Animations (Intersection Observer)
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// Typing Animation for Final Wish
// ========================================
function initTypingAnimation() {
    const text = "Happy Birthday, Papa! 🎂";
    const element = document.getElementById('typingText');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !element.classList.contains('typed')) {
                element.classList.add('typed');
                typeText(element, text, 0);
            }
        });
    }, observerOptions);

    observer.observe(element);
}

function typeText(element, text, index) {
    if (index < text.length) {
        element.textContent = text.substring(0, index + 1);
        setTimeout(() => {
            typeText(element, text, index + 1);
        }, 100);
    }
}

// ========================================
// Surprise Button with Confetti
// ========================================
function initSurpriseButton() {
    const btn = document.getElementById('surpriseBtn');
    const content = document.getElementById('surpriseContent');
    let isRevealed = false;

    btn.addEventListener('click', () => {
        if (!isRevealed) {
            isRevealed = true;
            content.classList.add('show');
            btn.textContent = '🎉 You\'re Amazing! 🎉';
            btn.style.animation = 'none';
            createConfetti();
            playCelebrationSound();
        }
    });
}

function createConfetti() {
    const container = document.getElementById('confetti');
    const colors = ['#D4AF37', '#E8C547', '#F8D7DA', '#E8B4BC', '#FFF8F0', '#FF6B6B', '#FFD93D'];
    const shapes = ['🎉', '✨', '💖', '🎊', '⭐', '🌟'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

function playCelebrationSound() {
    // Create a subtle celebration chime using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C major chord

        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                oscillator.frequency.value = freq;
                oscillator.type = 'sine';

                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 1);
            }, index * 100);
        });
    } catch (e) {
        // Audio API not supported, silently fail
    }
}

// ========================================
// Music Toggle
// ========================================
function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const backgroundMusic = document.getElementById('backgroundMusic');
    let isPlaying = false;

    // Set initial volume
    backgroundMusic.volume = 0.3;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            backgroundMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.innerHTML = '<span class="music-icon">🎵</span>';
        } else {
            backgroundMusic.play().catch(e => {
                console.log('Audio playback requires user interaction first');
            });
            musicToggle.classList.add('playing');
            musicToggle.innerHTML = '<span class="music-icon">🔊</span>';
        }
        isPlaying = !isPlaying;
    });

    // Auto-play attempt after first user interaction anywhere on page
    document.addEventListener('click', () => {
        if (!isPlaying) {
            backgroundMusic.play().then(() => {
                isPlaying = true;
                musicToggle.classList.add('playing');
                musicToggle.innerHTML = '<span class="music-icon">🔊</span>';
            }).catch(e => {
                // Auto-play was prevented, that's okay
            });
        }
    }, { once: true });
}

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// Parallax Effect for Hero Section
// ========================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;

    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ========================================
// Add Glow Effect on Scroll
// ========================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const scrollPosition = window.scrollY + window.innerHeight / 2;

        if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
            section.style.filter = 'brightness(1.05)';
        } else {
            section.style.filter = 'brightness(1)';
        }
    });
});

// ========================================
// Heartbeat Animation for Hero Title
// ========================================
setInterval(() => {
    const highlight = document.querySelector('.hero-title .highlight');
    if (highlight) {
        highlight.style.transition = 'transform 0.3s ease';
        highlight.style.transform = 'scale(1.1)';
        setTimeout(() => {
            highlight.style.transform = 'scale(1)';
        }, 300);
    }
}, 3000);

// ========================================
// Random Sparkle Effect on Timeline Photos
// ========================================
function createSparkle(element) {
    const sparkle = document.createElement('span');
    sparkle.style.cssText = `
        position: absolute;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, #FFF 0%, transparent 70%);
        border-radius: 50%;
        animation: sparkleAnim 0.6s ease-out forwards;
        pointer-events: none;
    `;

    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';

    element.style.position = 'relative';
    element.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 600);
}

// Add sparkle animation to stylesheet
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnim {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(2); opacity: 0; }
    }
`;
document.head.appendChild(sparkleStyle);

// Apply sparkle effect on hover for timeline photos
document.querySelectorAll('.photo-placeholder').forEach(photo => {
    photo.addEventListener('mouseenter', () => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createSparkle(photo), i * 100);
        }
    });
});

// ========================================
// Birthday Message Notification
// ========================================
window.addEventListener('load', () => {
    setTimeout(() => {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('🎂 Happy Birthday Papa! 🎂', {
                body: 'A special surprise awaits you! Click to see...',
                icon: '🎉'
            });
        }
    }, 5000);
});

// Request notification permission (optional)
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// ========================================
// Mobile Menu Enhancement
// ========================================
function isMobile() {
    return window.innerWidth <= 768;
}

// Add touch feedback for mobile
if (isMobile()) {
    document.querySelectorAll('.highlight-card, .timeline-content').forEach(el => {
        el.addEventListener('touchstart', () => {
            el.style.transform = 'scale(0.98)';
        });
        el.addEventListener('touchend', () => {
            el.style.transform = '';
        });
    });
}

// Update mobile detection on resize
window.addEventListener('resize', () => {
    // Re-initialize any responsive features if needed
});

console.log('🎉 Birthday website loaded with love! Happy Birthday Papa! ❤️');
