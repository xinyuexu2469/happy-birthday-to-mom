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

            // Handle slideshow sections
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

// Slideshow functionality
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
    const maxCycles = 3;
    
    images[currentIndex].classList.add('active');
    console.log('显示第一张图片');
    
    const interval = setInterval(() => {
        images[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % images.length;
        
        if (currentIndex === 0) {
            cycleCount++;
            console.log('完成第', cycleCount, '轮播放');
            
            if (cycleCount >= maxCycles) {
                clearInterval(interval);
                slideshows.delete(section);
                console.log('幻灯片播放完毕');
                return;
            }
        }
        
        images[currentIndex].classList.add('active');
        console.log('切换到图片', currentIndex + 1);
        
    }, 3500);
    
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

// ===== 音乐自动播放功能 =====
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let musicPlaying = false;

// 尝试自动播放音乐
function tryAutoPlayMusic() {
    bgMusic.play().then(() => {
        console.log('✅ 音乐自动播放成功');
        musicPlaying = true;
        musicBtn.classList.add('active');
    }).catch(err => {
        console.log('⚠️ 浏览器阻止了自动播放，需要用户交互');
        console.log('提示：滚动或点击页面后音乐会自动开始播放');
        musicPlaying = false;
        musicBtn.classList.remove('active');
        
        // 监听用户的第一次交互（滚动、点击、触摸）
        const startMusicOnInteraction = () => {
            if (!musicPlaying) {
                bgMusic.play().then(() => {
                    console.log('✅ 用户交互后音乐开始播放');
                    musicPlaying = true;
                    musicBtn.classList.add('active');
                    // 移除监听器
                    document.removeEventListener('scroll', startMusicOnInteraction);
                    document.removeEventListener('click', startMusicOnInteraction);
                    document.removeEventListener('touchstart', startMusicOnInteraction);
                }).catch(e => console.log('播放失败:', e));
            }
        };
        
        document.addEventListener('scroll', startMusicOnInteraction, { once: true });
        document.addEventListener('click', startMusicOnInteraction, { once: true });
        document.addEventListener('touchstart', startMusicOnInteraction, { once: true });
    });
}

// 音乐按钮点击事件
musicBtn.addEventListener('click', () => {
    if (musicPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('active');
        musicPlaying = false;
        console.log('⏸️ 音乐已暂停');
    } else {
        bgMusic.play().then(() => {
            musicBtn.classList.add('active');
            musicPlaying = true;
            console.log('▶️ 音乐开始播放');
        }).catch(err => {
            console.log('播放失败:', err);
        });
    }
});

// 设置音乐音量
bgMusic.volume = 0.35;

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

// Initial page load animation and auto-play music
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
    
    console.log('📖 页面加载完成');
    
    // 延迟1秒后尝试自动播放音乐
    setTimeout(() => {
        tryAutoPlayMusic();
    }, 1000);
});
