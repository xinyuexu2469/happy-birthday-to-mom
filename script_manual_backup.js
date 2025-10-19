// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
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

            // Handle slideshow sections - 重要修复！
            if (target.classList.contains('slideshow-section')) {
                console.log('启动幻灯片！', target);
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

// Slideshow functionality - 修复版
const slideshows = new Map();

function startSlideshow(section) {
    if (slideshows.has(section)) {
        console.log('幻灯片已经在播放');
        return;
    }
    
    const images = section.querySelectorAll('.slideshow-image');
    console.log('找到图片数量：', images.length);
    
    if (images.length === 0) return;
    
    let currentIndex = 0;
    let cycleCount = 0;
    const maxCycles = 3; // 循环播放3次
    
    // 立即显示第一张图片
    images[currentIndex].classList.add('active');
    console.log('显示第一张图片');
    
    // 创建幻灯片定时器
    const interval = setInterval(() => {
        // 移除当前图片的 active 类
        images[currentIndex].classList.remove('active');
        
        // 移动到下一张
        currentIndex = (currentIndex + 1) % images.length;
        
        // 如果回到第一张，增加循环计数
        if (currentIndex === 0) {
            cycleCount++;
            console.log('完成第', cycleCount, '轮播放');
            
            // 播放指定次数后停止
            if (cycleCount >= maxCycles) {
                clearInterval(interval);
                slideshows.delete(section);
                console.log('幻灯片播放完毕');
                return;
            }
        }
        
        // 显示下一张图片
        images[currentIndex].classList.add('active');
        console.log('切换到图片', currentIndex + 1);
        
    }, 3500); // 每张图片显示2.5秒
    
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
    let scrollSpeed = 1;
    autoScrollInterval = setInterval(() => {
        window.scrollBy(0, scrollSpeed);
        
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
    
    console.log('页面加载完成，准备好播放幻灯片');
});
