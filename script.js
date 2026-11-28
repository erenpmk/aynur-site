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
// Hidden Aynur love words easter egg
const aynurLove = ["Aynur'ı seviyorum","Sen benim kalbimde","Süslü bir melodiyim","Can kahve gibi kokar","Senin gülüşüm 💕","Sana Only","Sonsuz sevda","Seninle olmak bir hediye","Sen, hayatımın hikayesin","Seni sonsuza kadar"];
document.querySelectorAll('.reason-item').forEach(item=>{item.addEventListener('mouseover',()=>{const w=aynurLove[Math.floor(Math.random()*aynurLove.length)];const s=document.createElement('span');s.style.cssText='color:#ff69b4;font-style:italic;margin-top:0.5rem;display:block;s.textContent=w;this.appendChild(s)})});
// Proposal interaction
window.AYNUR_PROPOSAL = { step: 0, questions: ["Aynur, beni seviyor musun?", "Birlikçe bir yol geçmeyi seçer mi", "Hayatım seninle daha güzel olur", "Sana özel bir hediye veriyorum"] };

function showProposal() {
    const container = document.createElement('div');
    container.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255, 105, 180, 0.9); color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 1000; font-family: Playfair Display, serif;';
    container.innerHTML = '<div style="text-align: center; max-width: 500px;"><h2 style="font-size: 2rem; margin-bottom: 2rem;">Aynur &#9829;</h2><p style="font-size: 1.2rem; margin-bottom: 2rem; line-height: 1.6;">' + window.AYNUR_PROPOSAL.questions[window.AYNUR_PROPOSAL.step] + '</p><div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;"><button id="yes-btn" style="padding: 1rem 2rem; background: white; color: #ff69b4; border: none; border-radius: 25px; font-size: 1rem; font-weight: bold; cursor: pointer; transition: transform 0.2s;">Evet</button><button id="no-btn" style="padding: 1rem 2rem; background: #ff1493; color: white; border: none; border-radius: 25px; font-size: 1rem; font-weight: bold; cursor: pointer; transition: transform 0.2s;">Hayır</button></div></div>';
    document.body.appendChild(container);
    document.getElementById('yes-btn').addEventListener('click', function() { container.remove(); growFlowers(); });
    document.getElementById('no-btn').addEventListener('click', function() { window.AYNUR_PROPOSAL.step++; if (window.AYNUR_PROPOSAL.step < window.AYNUR_PROPOSAL.questions.length) { container.remove(); showProposal(); } else { container.remove(); growFlowers(); } });
}

function growFlowers() {
    let flowerCanvas = document.getElementById('flowerCanvas');
    if (!flowerCanvas) { flowerCanvas = document.createElement('canvas'); flowerCanvas.id = 'flowerCanvas'; flowerCanvas.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5;'; document.body.appendChild(flowerCanvas); }
    const ctx = flowerCanvas.getContext('2d'); function resize() { flowerCanvas.width = window.innerWidth; flowerCanvas.height = window.innerHeight; } resize(); window.addEventListener('resize', resize);
    const flowers = []; const flowerCount = 20; for (let i = 0; i < flowerCount; i++) { flowers.push({ x: Math.random() * flowerCanvas.width, y: flowerCanvas.height + 50, size: 20 + Math.random() * 30, speed: 0.5 + Math.random() * 1, petalCount: 5 + Math.random() * 5, color: 'rgba(' + (255 + Math.random() * (-10)) + ', ' + (105 + Math.random() * 50) + ', ' + (180 + Math.random() * 20) + ', 1)' }); } let animationId = null; let grown = 0; function drawFlowers() { ctx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height); flowers.forEach((flower, i) => { grown += flower.speed; flower.y -= flower.speed; ctx.fillStyle = flower.color; ctx.beginPath(); for (let j = 0; j < flower.petalCount; j++) { const angle = (j / flower.petalCount) * Math.PI * 2; const px = flower.x + Math.cos(angle) * (flower.size / 3); const py = flower.y + Math.sin(angle) * (flower.size / 3); if (j === 0) { ctx.moveTo(px, py); } else { ctx.lineTo(px, py); } } ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(34, 139, 34, 0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(flower.x, flower.y + flower.size / 2); ctx.lineTo(flower.x, flower.y + flower.size * 2); ctx.stroke(); ctx.fillStyle = '#ff69b4'; ctx.beginPath(); ctx.arc(flower.x, flower.y + flower.size / 4, 5, 0, Math.PI * 2); ctx.fill(); }); if (grown >= flowerCanvas.height - 100) { cancelAnimationFrame(animationId); } animationId = requestAnimationFrame(drawFlowers); } drawFlowers(); setTimeout(() => { const petals = []; for (let i = 0; i < 30; i++) { petals.push({ x: Math.random() * flowerCanvas.width, y: -20, size: 10 + Math.random() * 20, speed: 1 + Math.random() * 2, color: 'rgba(255, 185, 255, ' + (0.5 + Math.random() * 0.5) + ')' }); } let petalAnim = null; function drawPetals() { ctx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height); petals.forEach(p => { p.y += p.speed; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); }); const alive = petals.filter(p => p.y < flowerCanvas.height + 50); if (alive.length > 0) { petalAnim = requestAnimationFrame(drawPetals); } } drawPetals()); }, 2000); }

// Start proposal after 3 seconds
setTimeout(showProposal, 3000);