document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Management (Light / Dark Mode with localStorage & System Preference)
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    const getPreferredTheme = () => {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme) {
            return savedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const setTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    };

    // Initialize Theme
    setTheme(getPreferredTheme());

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 3. Real Swipeable Project Carousel Logic
    const track = document.getElementById('carouselTrack');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');
    const dotsNav = document.getElementById('carouselNavDots');
    const dots = Array.from(dotsNav.children);

    let currentIndex = 0;

    const updateCarousel = (targetIndex) => {
        track.style.transform = `translateX(-${targetIndex * 100}%)`;
        
        slides.forEach((slide, index) => {
            if (index === targetIndex) {
                slide.classList.add('current-slide');
            } else {
                slide.classList.remove('current-slide');
            }
        });

        dots.forEach((dot, index) => {
            if (index === targetIndex) {
                dot.classList.add('current-dot');
            } else {
                dot.classList.remove('current-dot');
            }
        });

        currentIndex = targetIndex;
    };

    nextButton.addEventListener('click', () => {
        const nextIndex = (currentIndex + 1) % slides.length;
        updateCarousel(nextIndex);
    });

    prevButton.addEventListener('click', () => {
        const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel(prevIndex);
    });

    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('button.carousel-dot');
        if (!targetDot) return;
        const targetIndex = dots.indexOf(targetDot);
        updateCarousel(targetIndex);
    });

    // Touch / Swipe support for mobile carousel
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });

    track.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    const handleSwipe = () => {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe Left -> Next
            const nextIndex = (currentIndex + 1) % slides.length;
            updateCarousel(nextIndex);
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe Right -> Prev
            const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel(prevIndex);
        }
    };

    // Keyboard navigation for carousel
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') {
            const nextIndex = (currentIndex + 1) % slides.length;
            updateCarousel(nextIndex);
        } else if (e.key === 'ArrowLeft') {
            const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel(prevIndex);
        }
    });

    // 4. Creative Gallery Lightbox Modal
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.getAttribute('data-title');
            
            lightboxImg.src = img.src;
            lightboxCaption.textContent = title;
            lightboxModal.classList.add('active');
        });
    });

    const closeLightbox = () => {
        lightboxModal.classList.remove('active');
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });

    // 5. Active Navbar Link Highlighting on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
});