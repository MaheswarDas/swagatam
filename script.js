// script.js
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const message = document.getElementById('message');
const question = document.getElementById('question');

// When Yes is clicked
yesBtn.addEventListener('click', () => {
    question.innerText = "Yay! 🏖️";
    message.classList.remove('hidden');
    noBtn.style.display = 'none'; // Hide the no button
});

// Function to move the No button
const moveButton = () => {
    // Calculate random position within the viewport
    // Subtracting button width/height so it doesn't go off-screen
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
};

// Move button on both mouseover (desktop) and click (mobile)
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('click', moveButton);