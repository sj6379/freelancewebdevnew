// Mobile Navigation Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Intersection Observer for Scroll Animations
const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Prevent form submission redirect (for demo purposes)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Message Sent!';
        btn.style.backgroundColor = '#27c93f';
        btn.style.borderColor = '#27c93f';

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
            btn.style.borderColor = '';
            contactForm.reset();
        }, 3000);
    });
}

// 3D Tilt Effect on the Glass Card with Mouse Movement
const glassCard = document.querySelector('.glass-card');
const heroVisual = document.querySelector('.hero-visual');

if (heroVisual && glassCard) {
    heroVisual.addEventListener('mousemove', (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        const y = e.clientY - rect.top;  // y position within the element.

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        glassCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        glassCard.style.transition = 'none';
    });

    heroVisual.addEventListener('mouseleave', () => {
        glassCard.style.transform = `perspective(1000px) rotateY(-15deg) rotateX(5deg)`;
        glassCard.style.transition = 'transform 0.5s ease';
    });
}

/* ------------------------------------- */
/* Keyboard Scrollytelling Logic         */
/* ------------------------------------- */
const FRAME_COUNT = 80;
const images = [];
let imagesLoaded = 0;

const canvas = document.getElementById('scroll-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const loadingOverlay = document.getElementById('story-loading');
const loadingProgress = document.getElementById('loading-progress');
const keyboardStory = document.getElementById('keyboard-story');



let animationFrameId;
let lastDrawnIndex = -1;

// 1. Preload Images
if (canvas && ctx) {
    for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        // The images are named keyboard video_000.jpg to keyboard video_079.jpg
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `Keyboard sequence/keyboard video_${frameNumber}.jpg`;

        img.onload = () => {
            imagesLoaded++;
            if (loadingProgress) {
                loadingProgress.innerText = `Loading sequence... ${Math.round((imagesLoaded / FRAME_COUNT) * 100)}%`;
            }

            // Wait until a good chunk (or all) are loaded before unlocking
            if (imagesLoaded === FRAME_COUNT) {
                if (loadingOverlay) {
                    loadingOverlay.classList.add('hidden');
                }
                handleResize(); // Initial draw
            }
        };
        images.push(img);
    }

    // 2. Draw Frame Logic (object-fit: contain equivalent)
    const drawFrame = (index) => {
        const img = images[index];
        if (!img || !img.complete) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth, drawHeight, offsetX = 0, offsetY = 0;

        if (canvasRatio > imgRatio) {
            drawHeight = canvas.height;
            drawWidth = img.width * (drawHeight / img.height);
            offsetX = (canvas.width - drawWidth) / 2;
        } else {
            drawWidth = canvas.width;
            drawHeight = img.height * (drawWidth / img.width);
            offsetY = (canvas.height - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // 3. Handle Resize
    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        if (lastDrawnIndex >= 0) {
            drawFrame(lastDrawnIndex);
        } else {
            drawFrame(0);
        }
    };
    window.addEventListener('resize', handleResize);

    let targetScrollProgress = 0;
    let currentScrollProgress = 0;
    const scrollLerpAmount = 0.06; // Slightly slower for more "buttery" feel
    let isAnimating = false;

    // 4. Scroll Logic
    const handleScroll = () => {
        if (imagesLoaded < FRAME_COUNT) return;

        const rect = keyboardStory.getBoundingClientRect();
        const startScroll = rect.top;
        const maxScroll = rect.height - window.innerHeight;

        let progress = -startScroll / maxScroll;
        targetScrollProgress = Math.max(0, Math.min(1, progress));

        // Start animation loop if not already running
        if (!isAnimating) {
            isAnimating = true;
            requestAnimationFrame(animate);
        }
    };

    // 5. Animation Loop for Smooth Lerping
    const animate = () => {
        // Calculate delta
        const delta = targetScrollProgress - currentScrollProgress;

        // Linear Interpolation
        currentScrollProgress += delta * scrollLerpAmount;

        // Stop if we're very close to target to save resources
        if (Math.abs(delta) < 0.0001) {
            currentScrollProgress = targetScrollProgress;
            isAnimating = false;
        }

        // Map to frame index
        const frameIndex = Math.floor(currentScrollProgress * (FRAME_COUNT - 1));

        if (frameIndex !== lastDrawnIndex) {
            drawFrame(frameIndex);
            lastDrawnIndex = frameIndex;
        }

        if (isAnimating) {
            requestAnimationFrame(animate);
        }
    };

    window.addEventListener('scroll', handleScroll);
}
