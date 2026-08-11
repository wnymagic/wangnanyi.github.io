const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('open', !expanded);
});

navLinks.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
});

const cards = [...document.querySelectorAll('.playing-card')];
const shuffleButton = document.querySelector('.shuffle-button');
const positions = [
    { x: -118, y: 16, r: -15 },
    { x: -62, y: -4, r: -8 },
    { x: 0, y: -14, r: 0 },
    { x: 62, y: -4, r: 8 },
    { x: 118, y: 16, r: 15 }
];

cards.forEach((card) => {
    card.addEventListener('click', () => {
        const faceUp = card.classList.toggle('is-face-up');
        card.setAttribute('aria-pressed', String(faceUp));
    });
});

shuffleButton.addEventListener('click', () => {
    const shuffled = [...positions].sort(() => Math.random() - .5);
    cards.forEach((card, index) => {
        const position = shuffled[index];
        card.style.setProperty('--x', `${position.x}px`);
        card.style.setProperty('--y', `${position.y}px`);
        card.style.setProperty('--r', `${position.r}deg`);
        card.style.zIndex = String(index + 1);
        card.classList.remove('is-face-up');
        card.setAttribute('aria-pressed', 'false');
    });
});

lucide.createIcons();
