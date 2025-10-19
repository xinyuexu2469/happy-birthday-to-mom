// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            
            // Handle text fade-in animations
            const paragraphs = target.querySelectorAll('.fade-in-up');
            paragraphs.forEach((p, index) => {
                setTimeout(() => {
                    p.classList.add('visible');
                }, index * 300);
            });

            // Handle title animation
            const title = target.querySelector('.title');
            if (title) {
                title.classList.add('visible');
            }

            // Handle background color transition
            const bgColor = target.dataset.bgColor;
            if (bgColor) {
                document.body.style.backgroundColor = bgColor;
            }

            // Handle slideshow sections
            if (target.classList.contains('slideshow-section')) {
                startSlideshow(target);
            }

            // Handle final section animations
            if (target.classList.contains('final-section')) {
                const photos = target.querySelectorAll('.final-photo');
                photos.forEach((photo, index) => {
                    setTimeout(() => {
                        photo.classList.add('visible');
                    }, index * 500);
                });
                
                setTimeout(() => {
                    const message = target.querySelector('.closing-message');
                    if (message) {
                        message.classList.add('visible');
                    }
                }, 1500);
            }
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.letter-section, .slideshow-section, .final-section').forEach(section => {
    observer.observe(section);
});

// Slideshow functionality
const slideshows = new Map();

function startSlideshow(section) {
    if (slideshows.has(section)) return; // Already started
    
    const images = section.querySelectorAll('.slideshow-image');
    if (images.length === 0) return;
    
    let currentIndex = 0;
    
    // Show first image
    images[currentIndex].classList.add('active');
    
    // Create interval for slideshow
    const interval = setInterval(() => {
        images[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add('active');
        
        // Stop after showing all images once
        if (currentIndex === 0) {
            clearInterval(interval);
            slideshows.delete(section);
        }
    }, 2000); // 2 seconds per image
    
    slideshows.set(section, interval);
}

// Auto-scroll functionality
let autoScrolling = false;
let autoScrollInterval;
const autoScrollBtn = document.getElementById('autoScrollBtn');

autoScrollBtn.addEventListener('click', () => {
    autoScrolling = !autoScrolling;
    autoScrollBtn.classList.toggle('active');
    
    if (autoScrolling) {
        startAutoScroll();
    } else {
        stopAutoScroll();
    }
});

function startAutoScroll() {
    let scrollSpeed = 1; // pixels per interval
    autoScrollInterval = setInterval(() => {
        window.scrollBy(0, scrollSpeed);
        
        // Stop when reaching bottom
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
            stopAutoScroll();
            autoScrollBtn.classList.remove('active');
            autoScrolling = false;
        }
    }, 30);
}

function stopAutoScroll() {
    if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
        autoScrollInterval = null;
    }
}

// Stop auto-scroll on manual scroll
let scrollTimeout;
window.addEventListener('wheel', () => {
    if (autoScrolling) {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Resume auto-scroll after 1 second of no manual scrolling
        }, 1000);
    }
}, { passive: true });

// Music functionality
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let musicPlaying = false;

musicBtn.addEventListener('click', () => {
    if (musicPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('active');
    } else {
        bgMusic.play().catch(err => {
            console.log('Music playback requires user interaction');
        });
        musicBtn.classList.add('active');
    }
    musicPlaying = !musicPlaying;
});

// Set music volume
bgMusic.volume = 0.3;

// Smooth section transitions
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.letter-section, .slideshow-section, .final-section');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isVisible) {
            const bgColor = section.dataset.bgColor;
            if (bgColor) {
                document.body.style.backgroundColor = bgColor;
            }
        }
    });
});

// Initial page load animation
window.addEventListener('load', () => {
    const firstSection = document.querySelector('.section-1');
    if (firstSection) {
        const title = firstSection.querySelector('.title');
        if (title) {
            setTimeout(() => {
                title.style.opacity = '1';
            }, 500);
        }
    }
});
