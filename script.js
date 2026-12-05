// 原神宣传网页 - 交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // 初始化英雄区域轮播
    initHeroSlider();

    // 初始化导航栏
    initNavbar();

    // 初始化滚动动画
    initScrollAnimations();

    // 初始化角色卡片交互
    initCharacterCards();
});

// 英雄区域轮播
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval = null;
    let isHovered = false;

    // 切换幻灯片
    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');

        currentSlide = index;

        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    // 下一张幻灯片
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    // 开始自动轮播
    function startSlider() {
        if (!isHovered && slideInterval === null) {
            slideInterval = setInterval(nextSlide, 5000);
        }
    }

    // 停止自动轮播
    function stopSlider() {
        clearInterval(slideInterval);
        slideInterval = null;
    }

    // 点击指示器切换
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopSlider();
            goToSlide(index);
            startSlider();
        });
    });

    // 鼠标悬停暂停
    const hero = document.querySelector('.hero');
    hero.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch') {
            isHovered = true;
            stopSlider();
        }
    });
    hero.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'touch') {
            isHovered = false;
            startSlider();
        }
    });

    // 开始轮播
    startSlider();
}

// 导航栏
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    // 滚动效果
    let lastScrollY = 0;

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // 更新活动链接
        updateActiveLink();

        lastScrollY = currentScrollY;
    });

    // 移动端菜单
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // 平滑滚动
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const offset = 70;
                const targetPosition = targetElement.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // 关闭移动菜单
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            }
        });
    });
}

// 更新活动链接
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

// 滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    const animateElements = document.querySelectorAll('.news-card, .character-card, .character-featured, .world-item, .feature-item');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // 添加动画类
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// 角色卡片交互
function initCharacterCards() {
    const characterCards = document.querySelectorAll('.character-card');
    const featuredCharacter = document.querySelector('.character-featured');

    // 角色卡片悬停效果
    characterCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 特色角色卡片悬停效果
    if (featuredCharacter) {
        featuredCharacter.addEventListener('mouseenter', function() {
            const bg = this.querySelector('.character-bg');
            if (bg) {
                bg.style.transform = 'scale(1.1)';
            }
        });

        featuredCharacter.addEventListener('mouseleave', function() {
            const bg = this.querySelector('.character-bg');
            if (bg) {
                bg.style.transform = 'scale(1)';
            }
        });
    }

    // 世界卡片悬停效果
    const worldItems = document.querySelectorAll('.world-item');
    worldItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const img = this.querySelector('.world-image');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });

        item.addEventListener('mouseleave', function() {
            const img = this.querySelector('.world-image');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
}

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 键盘导航支持
document.addEventListener('keydown', function(e) {
    // ESC 关闭移动菜单
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        const menuToggle = document.querySelector('.menu-toggle');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    }

    // 左右箭头切换轮播
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const slides = document.querySelectorAll('.hero-slide');
        const indicators = document.querySelectorAll('.indicator');
        let currentSlide = 0;

        slides.forEach((slide, index) => {
            if (slide.classList.contains('active')) {
                currentSlide = index;
            }
        });

        let nextSlide;
        if (e.key === 'ArrowLeft') {
            nextSlide = (currentSlide - 1 + slides.length) % slides.length;
        } else {
            nextSlide = (currentSlide + 1) % slides.length;
        }

        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        slides[nextSlide].classList.add('active');
        indicators[nextSlide].classList.add('active');
    }
});

// 性能优化：图片懒加载
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // 降级处理
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// 错误处理
window.addEventListener('error', function(e) {
    // 图片加载失败时的处理
    if (e.target.tagName === 'IMG') {
        e.target.style.display = 'none';
        console.warn('图片加载失败:', e.target.src);
    }
});

// 导出函数供外部使用
window.GenshinPage = {
    initHeroSlider,
    initNavbar,
    initScrollAnimations,
    initCharacterCards
};
