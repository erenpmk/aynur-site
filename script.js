document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function getHeartPoints(t) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        return { x, y };
    }

    function createParticles() {
        particles = [];
        const count = reducedMotion ? 50 : 100;
        for (let i = 0; i < count; i++) {
            const t = (Math.PI * 2 * i) / count;
            const { x, y } = getHeartPoints(t);
            particles.push({
                x: x * 3 + canvas.width / 2,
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

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fill();
            p.x += p.speedX;
            p.y += p.speedY;
            p.opacity -= p.fadeSpeed;
            if (p.opacity <= 0) p.opacity = 1;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
        });
        animationId = requestAnimationFrame(drawParticles);
    }

    createParticles();
    if (!reducedMotion) drawParticles();

    canvas.addEventListener('mousemove', () => {
        if (!reducedMotion && animationId) cancelAnimationFrame(animationId);
    });
    canvas.addEventListener('mouseleave', () => {
        if (!reducedMotion && animationId === null) drawParticles();
    });
});

// Proposal Interaction
window.AYNUR_PROPOSAL = { step: 0, questions: ['Aynur, beni seviyor musun?', 'Birlikçe bir yol geçmeyi seçer misin?', 'Hayatım seninle daha güzel olur', 'Sana özel bir hediye veriyorum'] };

function showProposal() {
    const container = document.createElement('div');
    container.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255, 105, 180, 0.9); color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 1000; font-family: Playfair Display, serif;'; 
    container.innerHTML = '<div style="text-align: center; max-width: 500px;"><h2 style="font-size: 2rem; margin-bottom: 2rem;">Aynur ❤</h2><p style="font-size: 1.2rem; margin-bottom: 2rem;">' + window.AYNUR_PROPOSAL.questions[window.AYNUR_PROPOSAL.step] + '</p><div style="display: flex; gap: 1rem; justify-content: center;"><button id="yes-btn" style="padding: 1rem 2rem; background: white; color: #ff69b4; border: none; border-radius: 25px; font-weight: bold;">Evet</button><button id="no-btn" style="padding: 1rem 2rem; background: #ff1493; color: white; border: none; border-radius: 25px; font-weight: bold;">Hayır</button></div></div>';
    document.body.appendChild(container);
    document.getElementById('yes-btn').onclick = () => { container.remove(); growFlowers(); };
    document.getElementById('no-btn').onclick = () => {
        window.AYNUR_PROPOSAL.step++;
        if (window.AYNUR_PROPOSAL.step < window.AYNUR_PROPOSAL.questions.length) {
            container.remove();
            showProposal();
        } else {
            container.remove();
            growFlowers();
        }
    };
}

function growFlowers() {
    const fc = document.createElement('canvas');
    fc.id = 'flowerCanvas';
    fc.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5;';
    document.body.appendChild(fc);
    const fctx = fc.getContext('2d');
    function resize() { fc.width = window.innerWidth; fc.height = window.innerHeight; }
    resize(); window.addEventListener('resize', resize);
    const flowers = [];
    for (let i = 0; i < 20; i++) {
        flowers.push({
            x: Math.random() * fc.width,
            y: fc.height + 50,
            size: 20 + Math.random() * 30,
            speed: 0.5 + Math.random(),
            color: 'rgba(255, 105, 180, ' + (0.8 + Math.random() * 0.2) + ')'
        });
    }
    let grown = 0, animId;
    function draw() {
        fctx.clearRect(0, 0, fc.width, fc.height);
        flowers.forEach(f => {
            grown += f.speed;
            f.y -= f.speed;
            fctx.fillStyle = f.color;
            fctx.beginPath();
            fctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
            fctx.fill();
            fctx.fillStyle = '#2e8b57';
            fctx.beginPath();
            fctx.moveTo(f.x, f.y + f.size);
            fctx.lineTo(f.x, f.y + f.size * 2);
            fctx.stroke();
            fctx.fillStyle = '#ff69b4';
            fctx.beginPath();
            fctx.arc(f.x, f.y + f.size / 3, 4, 0, Math.PI * 2);
            fctx.fill();
        });
        if (grown >= fc.height - 100) cancelAnimationFrame(animId);
        animId = requestAnimationFrame(draw);
    }
    draw();
    setTimeout(() => {
        const petals = [];
        for (let i = 0; i < 30; i++) petals.push({ x: Math.random() * fc.width, y: -20, size: 10 + Math.random() * 15, speed: 1 + Math.random() });
        let pAnim;
        function drawPetals() {
            fctx.clearRect(0, 0, fc.width, fc.height);
            petals.forEach(p => {
                p.y += p.speed;
                fctx.fillStyle = 'rgba(255, 185, 255, 0.8)';
                fctx.beginPath();
                fctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                fctx.fill();
            });
            const alive = petals.filter(p => p.y < fc.height + 50);
            if (alive.length > 0) pAnim = requestAnimationFrame(drawPetals);
        }
        drawPetals();
    }, 2000);
}

setTimeout(showProposal, 3000);