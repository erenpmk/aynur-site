document.addEventListener('DOMContentLoaded', function() {
    // Heart canvas animation
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Set canvas dimensions
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Heart shape points
    function getHeartPoints(t) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        return { x, y };
    }

    // Create particles
    function createParticles() {
        particles = [];
        const particleCount = reducedMotion ? 50 : 100;

        for (let i = 0; i < particleCount; i++) {
            const t = (Math.PI * 2 * i) / particleCount;
            const { x, y } = getHeartPoints(t);

            particles.push({
                x: x * 3 + canvas.width / 2,  // Scale and center
                y: y * 3 + canvas.height / 2,
                color: 'rgba(255, 105, 180, ' + (0.3 + Math.random() * 0.4) + ')',
                size: 2 + Math.random() * 4,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: 1,
                fadeSpeed: 0.002 + Math.random() * 0.003
            });
        }
    }

    // Draw particles
    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = particle.opacity;
            ctx.fill();
        });

        particleOpacity -= particleFadeSpeed;

        if (particleOpacity <= 0) {
            particleOpacity = 1;
        }

        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Gentle floating animation
            if (!reducedMotion) {
                particle.opacity -= particle.fadeSpeed;
            }

            // Wrap around
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;
        });

        animationId = requestAnimationFrame(drawParticles);
    }

    // Initialize
    createParticles();

    if (!reducedMotion) {
        drawParticles();
    }

    // Mouse interaction
    canvas.addEventListener('mousemove', (e) => {
        if (!reducedMotion && animationId) {
            cancelAnimationFrame(animationId);
        }
    });

    canvas.addEventListener('mouseleave', () => {
        if (!reducedMotion && animationId === null) {
            drawParticles();
        }
    });

    // Touch support
    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (!reducedMotion) {
            particles = [];
        }
    }, { passive: false });

    // Mobile detection and reduced motion handling
    function checkDevice() {
        const isMobile = /Mobi|Android|iPhone|iPad/.test(navigator.userAgent);
        if (isMobile && !reducedMotion) {
            // Simplified animation on mobile
            particles = [];
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const touchCount = Math.min(30, Math.floor(canvas.width / 20));
            for (let i = 0; i < touchCount; i++) {
                const t = (Math.PI * 2 * i) / touchCount;
                const { x, y } = getHeartPoints(t);

                ctx.beginPath();
                ctx.arc(
                    x * 2 + canvas.width / 2,
                    y * 2 + canvas.height / 2,
                    2 + Math.random() * 3,
                    0,
                    Math.PI * 2
                );
                ctx.fillStyle = 'rgba(255, 105, 180, ' + (0.5 + Math.random() * 0.5) + ')';
                ctx.globalAlpha = 0.8;
                ctx.fill();
            }
        }
    }

    checkDevice();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: reducedMotion ? 'instant' : 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for section animations
    if (!reducedMotion) {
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

        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(section);
        });
    }
});