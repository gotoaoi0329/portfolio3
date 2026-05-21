const sectionNames = ['About Me', 'Selected Works', 'Skills & Tools', 'Get in Touch'];
const planetColors = ['var(--color-planet-1)', 'var(--color-planet-2)', 'var(--color-planet-3)', 'var(--color-planet-4)'];
let currentSection = 0;
let isScrolling = false;

function updateSection(index) {
    if (index < 0 || index > 3 || index === currentSection) return;

    const prev = document.querySelector('.planet-section.active');
    if (prev) {
        prev.classList.add('exit');
        prev.classList.remove('active');
        setTimeout(() => prev.classList.remove('exit'), 600);
    }

    currentSection = index;

    setTimeout(() => {
        document.querySelectorAll('.planet-section')[currentSection].classList.add('active');
    }, 80);

    document.querySelectorAll('.orbit-dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentSection);
    });

    document.querySelectorAll('.section-nav-item').forEach((btn, i) => {
        btn.classList.toggle('active', i === currentSection);
        btn.setAttribute('aria-current', i === currentSection ? 'true' : 'false');
    });

    document.querySelector('.nav-section-name').textContent = sectionNames[currentSection];
    document.documentElement.style.setProperty('--active-color', planetColors[currentSection]);

    const fill = document.querySelector('.section-progress-fill');
    if (fill) fill.style.height = ((currentSection + 1) / 4 * 100) + '%';
}

function initParallax() {
    const els = document.querySelectorAll('[data-parallax]');
    let mx = 0, my = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function animate() {
        cx += (mx - cx) * 0.05;
        cy += (my - cy) * 0.05;
        els.forEach(el => {
            const s = parseFloat(el.dataset.parallax) * 30;
            el.style.transform = `translate(${cx * s}px, ${cy * s}px)`;
        });
        requestAnimationFrame(animate);
    }
    animate();
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.body.classList.remove('loading');
        document.querySelector('.loading-screen').classList.add('hidden');
    }, 1500);

    const cursor = document.querySelector('.cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 6 + 'px';
        cursor.style.top = e.clientY - 6 + 'px';
    });

    document.querySelectorAll('a, button, .section-nav-item, .skill-tags span').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });

    document.querySelector('.planet-section[data-index="0"]').classList.add('active');
    document.querySelector('.dot-1').classList.add('active');
    document.querySelector('.nav-section-name').textContent = sectionNames[0];
    document.documentElement.style.setProperty('--active-color', planetColors[0]);

    initParallax();

    // スクロールヒントを5秒後にフェードアウト
    const hint = document.querySelector('.scroll-hint');
    setTimeout(() => { if (hint) hint.style.opacity = '0'; }, 5000);

    let accDelta = 0;
    const THRESHOLD = 100;

    window.addEventListener('wheel', (e) => {
        if (isScrolling) return;
        accDelta += e.deltaY;
        if (Math.abs(accDelta) >= THRESHOLD) {
            isScrolling = true;
            updateSection(currentSection + (accDelta > 0 ? 1 : -1));
            accDelta = 0;
            setTimeout(() => { isScrolling = false; }, 900);
        }
    }, { passive: true });

    document.querySelectorAll('.section-nav-item').forEach(btn => {
        btn.addEventListener('click', () => updateSection(parseInt(btn.dataset.index)));
    });

    let touchStartY = 0;
    document.addEventListener('touchstart', (e) => { touchStartY = e.touches[0].clientY; }, { passive: true });
    document.addEventListener('touchend', (e) => {
        const diff = touchStartY - e.changedTouches[0].clientY;
        if (Math.abs(diff) > 80) updateSection(currentSection + (diff > 0 ? 1 : -1));
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); updateSection(currentSection + 1); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); updateSection(currentSection - 1); }
        if (e.key === 'Home') { e.preventDefault(); updateSection(0); }
        if (e.key === 'End') { e.preventDefault(); updateSection(3); }
    });
});
