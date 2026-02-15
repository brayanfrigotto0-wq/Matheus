const heartButton = document.getElementById('heartButton');
const initialState = document.getElementById('initialState');
const revealState = document.getElementById('revealState');
const closeBtn = document.getElementById('closeBtn');
const confettiContainer = document.getElementById('confettiContainer');
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');

heartButton.addEventListener('click', revealMessage);
closeBtn.addEventListener('click', hideMessage);
btnYes.addEventListener('click', () => {
    window.location.href = 'milan.html';
});
btnNo.addEventListener('click', showNoResponse);

// Detectar dispositivo móvel
function isMobileDevice() {
    return window.innerWidth <= 768;
}

function revealMessage() {
    initialState.style.display = 'none';
    revealState.classList.remove('hidden');
    createConfetti();
}

function hideMessage() {
    revealState.classList.add('hidden');
    initialState.style.display = 'block';
    confettiContainer.innerHTML = '';
}

function showNoResponse() {
    if (isMobileDevice()) {
        // Em celular, move para um local aleatório próximo
        btnNo.style.position = 'fixed';
        btnNo.style.left = Math.random() * 70 + '%';
        btnNo.style.top = Math.random() * 50 + '%';
        btnNo.style.zIndex = 25;
    } else {
        // Em desktop, move livremente
        btnNo.style.position = 'fixed';
        btnNo.style.left = Math.random() * 80 + '%';
        btnNo.style.top = Math.random() * 60 + '%';
        btnNo.style.zIndex = 25;
    }
}

function createConfetti() {
    const confettiCount = isMobileDevice() ? 30 : 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        const randomX = Math.random() * 100;
        const randomDelay = Math.random() * 0.5;
        const randomDuration = 2 + Math.random() * 1;
        
        confetti.style.left = randomX + '%';
        confetti.style.top = '-10px';
        confetti.style.animationDelay = randomDelay + 's';
        confetti.style.animationDuration = randomDuration + 's';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        confettiContainer.appendChild(confetti);
    }
}
