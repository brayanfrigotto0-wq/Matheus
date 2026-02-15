const confettiContainer = document.getElementById('confettiContainer');

// Detectar dispositivo móvel
function isMobileDevice() {
    return window.innerWidth <= 768;
}

function createMassiveConfetti() {
    const confettiCount = isMobileDevice() ? 80 : 200;
    const colors = ['confetti-red', 'confetti-black', 'confetti-gold', 'confetti-white'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.classList.add('confetti', randomColor);
        
        const randomX = Math.random() * 100;
        const randomDelay = Math.random() * 0.8;
        const randomDuration = 3 + Math.random() * 2;
        const randomRotation = Math.random() * 360;
        const randomSize = 8 + Math.random() * 8;
        
        confetti.style.left = randomX + '%';
        confetti.style.top = '-20px';
        confetti.style.width = randomSize + 'px';
        confetti.style.height = randomSize + 'px';
        confetti.style.animationDelay = randomDelay + 's';
        confetti.style.animationDuration = randomDuration + 's';
        confetti.style.transform = `rotate(${randomRotation}deg)`;
        
        confettiContainer.appendChild(confetti);
    }
}

function goBack() {
    window.location.href = 'matheus.html';
}

// Disparar confetes ao carregar a página
window.addEventListener('load', createMassiveConfetti);

// Gerar mais confetes a cada 2 segundos (apenas em desktop)
if (!isMobileDevice()) {
    setInterval(() => {
        const newConfetti = document.createElement('div');
        const colors = ['confetti-red', 'confetti-black', 'confetti-gold', 'confetti-white'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        newConfetti.classList.add('confetti', randomColor);
        
        const randomX = Math.random() * 100;
        const randomDuration = 3 + Math.random() * 2;
        const randomSize = 8 + Math.random() * 8;
        
        newConfetti.style.left = randomX + '%';
        newConfetti.style.top = '-20px';
        newConfetti.style.width = randomSize + 'px';
        newConfetti.style.height = randomSize + 'px';
        newConfetti.style.animationDuration = randomDuration + 's';
        
        confettiContainer.appendChild(newConfetti);
    }, 200);
}
