// ===== Allowed Names (case-insensitive) =====
const ALLOWED_NAMES = [
    'jimi',
    'giftedjimi',
    'oluwajimisayo',
    'olami',
    'favour'
];

// ===== DOM Elements =====
const nameModal = document.getElementById('nameModal');
const babeNameInput = document.getElementById('babeNameInput');
const unlockBtn = document.getElementById('unlockBtn');
const errorMessage = document.getElementById('errorMessage');
const mainContent = document.getElementById('mainContent');
const envelope = document.getElementById('envelope');
const valentineMessage = document.getElementById('valentineMessage');
const displayName = document.getElementById('displayName');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const heartsContainer = document.getElementById('heartsContainer');
const sparkles = document.getElementById('sparkles');
const confetti = document.getElementById('confetti');
const heartExplosion = document.getElementById('heartExplosion');

// ===== Create Floating Hearts =====
function createFloatingHearts() {
    const hearts = ['💕', '💖', '💗', '💝', '❤️', '💘', '💓', '💞'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 500);
}

// ===== Create Sparkles =====
function createSparkles() {
    for (let i = 0; i < 50; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkles.appendChild(sparkle);
    }
}

// ===== Create Confetti =====
function createConfetti() {
    const colors = ['#ff6b9d', '#ffd700', '#ff1744', '#9c27b0', '#00bcd4', '#4caf50'];
    const shapes = ['circle', 'square', 'triangle'];

    for (let i = 0; i < 100; i++) {
        const confettiPiece = document.createElement('div');
        confettiPiece.className = 'confetti';
        confettiPiece.style.left = Math.random() * 100 + 'vw';
        confettiPiece.style.background = colors[Math.floor(Math.random() * colors.length)];
        confettiPiece.style.animationDelay = Math.random() * 2 + 's';
        confettiPiece.style.animationDuration = (Math.random() * 2 + 2) + 's';

        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        if (shape === 'circle') {
            confettiPiece.style.borderRadius = '50%';
        } else if (shape === 'triangle') {
            confettiPiece.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
        }

        confetti.appendChild(confettiPiece);
    }
}

// ===== Verify Name =====
function verifyName() {
    const enteredName = babeNameInput.value.trim().toLowerCase();

    if (ALLOWED_NAMES.includes(enteredName)) {
        // Success! Store the display name
        const displayNameText = babeNameInput.value.charAt(0).toUpperCase() + babeNameInput.value.slice(1);
        displayName.textContent = displayNameText;

        // Animate modal out
        nameModal.classList.add('hidden');

        // Show main content
        setTimeout(() => {
            mainContent.classList.add('active');
        }, 500);

        return true;
    } else {
        // Show error
        babeNameInput.classList.add('error');
        errorMessage.classList.add('show');

        // Remove error after animation
        setTimeout(() => {
            babeNameInput.classList.remove('error');
        }, 500);

        return false;
    }
}

// ===== Show Valentine Message =====
function showValentineMessage() {
    envelope.classList.add('hidden');
    valentineMessage.classList.add('active');
}

// ===== Show Celebration =====
function showCelebration() {
    valentineMessage.classList.remove('active');
    valentineMessage.style.display = 'none';
    celebration.classList.add('active');

    // Create confetti
    createConfetti();

    // Heart explosion
    const hearts = ['💕', '💖', '💗', '💝', '❤️', '💘', '💓', '💞', '🎉', '✨'];
    heartExplosion.innerHTML = hearts.join(' ');
}

// ===== No Button Escape Effect =====
let noButtonEscapeCount = 0;

function escapeNoButton() {
    noButtonEscapeCount++;

    const messages = [
        "Nice try! 😏",
        "Nope! 😄",
        "Can't catch me! 💨",
        "Really? 🤔",
        "Just say YES! 💕",
        "I knew you'd try! 😂",
        "Come on... 🥺",
        "Please? 💖"
    ];

    if (noButtonEscapeCount <= 8) {
        // Move the button to a random position
        const maxX = window.innerWidth - noBtn.offsetWidth - 50;
        const maxY = window.innerHeight - noBtn.offsetHeight - 50;
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.textContent = messages[noButtonEscapeCount - 1];
    } else {
        // Eventually hide the button
        noBtn.style.display = 'none';
    }
}

// ===== Event Listeners =====
unlockBtn.addEventListener('click', verifyName);

babeNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        verifyName();
    }
});

babeNameInput.addEventListener('input', () => {
    errorMessage.classList.remove('show');
});

envelope.addEventListener('click', showValentineMessage);

yesBtn.addEventListener('click', showCelebration);

noBtn.addEventListener('mouseenter', escapeNoButton);
noBtn.addEventListener('click', escapeNoButton);

// ===== Initialize =====
createFloatingHearts();
createSparkles();

// Add some initial hearts
for (let i = 0; i < 10; i++) {
    setTimeout(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        const hearts = ['💕', '💖', '💗', '💝', '❤️'];
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heartsContainer.appendChild(heart);
    }, i * 200);
}

// ===== Add Some Magic Touch =====
document.addEventListener('mousemove', (e) => {
    // Create trail hearts occasionally
    if (Math.random() > 0.95) {
        const trailHeart = document.createElement('div');
        trailHeart.textContent = '💕';
        trailHeart.style.position = 'fixed';
        trailHeart.style.left = e.clientX + 'px';
        trailHeart.style.top = e.clientY + 'px';
        trailHeart.style.pointerEvents = 'none';
        trailHeart.style.fontSize = '20px';
        trailHeart.style.zIndex = '9999';
        trailHeart.style.transition = 'all 1s ease-out';
        document.body.appendChild(trailHeart);

        setTimeout(() => {
            trailHeart.style.transform = 'translateY(-50px) scale(0)';
            trailHeart.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            trailHeart.remove();
        }, 1000);
    }
});

// ===== Console Love Message =====
console.log('%c💕 Made with Love 💕', 'font-size: 30px; color: #ff6b9d;');
console.log('%cFor someone very special...', 'font-size: 16px; color: #ffd1dc;');
