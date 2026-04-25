const openingScreen = document.getElementById('openingScreen');
const mainContent = document.getElementById('mainContent');
const crushNameInput = document.getElementById('crushName');
const startButton = document.getElementById('startButton');
const displayName = document.getElementById('displayName');
const messageContainer = document.getElementById('messageContainer');
const nextPageButton = document.getElementById('nextPageButton');
const loveEffect = document.querySelector('.loveEffect');

const messages = [
    "Te amar é muito mais do que um sentimento. É como se o universo tivesse ",
    "escrito teu nome nas estrelas e ao me encontrar, elas caíram todas dentro ",
    "de mim. Quando te amo, o mundo para, o tempo se rende, e até o silencio ",
    "entende que voce éa razão de tudo em mim. Não é so amor... é alma, é fé, ",
    "é eternidade em forma de alguém. E se eu tiver que viver mil vezes, em todas elas, ", 
    "EU ESCOLHO TE AMAR PRIMEIRO!!🤍",
];

let currentMessageIndex = 0;

function showNextMessageWithTypingAnimation() {
    if (currentMessageIndex < messages.length) {
        const text = messages[currentMessageIndex];
        const messageElement = document.createElement('p');
        messageElement.classList.add('message');
        messageContainer.appendChild(messageElement);

        let charIndex = 0;
        const typingInterval = setInterval(() => {
            if (charIndex < text.length) {
                messageElement.textContent += text.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typingInterval);
                currentMessageIndex++;
                if (currentMessageIndex < messages.length) {
                    setTimeout(showNextMessageWithTypingAnimation, 1000);
                }
            }
        }, 100);
    }
}

function createLoveEffect() {
    const emojis = ['❤️', '💖', '💕', '💘', '🤍'];
    for (let i = 0; i < 50; i++) {
        const span = document.createElement('span');
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDuration = Math.random() * 3 + 2 + 's';
        loveEffect.appendChild(span);
    }
}

function shakeButton() {
    startButton.classList.add('shake');
    setTimeout(() => {
        startButton.classList.remove('shake');
    }, 500);
}

startButton.addEventListener('click', () => {
    const name = crushNameInput.value.trim();
    if (name) {
        displayName.textContent = name;
        openingScreen.style.display = 'none';
        mainContent.style.display = 'block';
        currentMessageIndex = 0;
        messageContainer.innerHTML = '';
        showNextMessageWithTypingAnimation();
    } else {
        shakeButton();
        alert("coloque seu nome!");
    }
});

nextPageButton.addEventListener('click', () => {
    window.location.href = "Flower.html";
});

createLoveEffect();
