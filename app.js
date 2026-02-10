// Intro animation timing
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('intro').style.display = 'none';
        document.getElementById('mainApp').style.display = 'flex';
    }, 5000);
});

let inactivityTimer;
const display = document.getElementById('display');
const buttons = [
    {value: '7', class: ''}, {value: '8', class: ''}, {value: '9', class: ''}, {value: '÷', class: 'operator', action: '/'},
    {value: '4', class: ''}, {value: '5', class: ''}, {value: '6', class: ''}, {value: '×', class: 'operator', action: '*'},
    {value: '1', class: ''}, {value: '2', class: ''}, {value: '3', class: ''}, {value: '−', class: 'operator', action: '-'},
    {value: '0', class: ''}, {value: '.', class: 'operator'}, {value: '+', class: 'operator'},
    {value: 'AC', class: 'operator btn-ac'}, {value: '⌫', class: 'operator'}, {value: '=', class: 'equal operator'}
];

function startDanceMode() {
    document.getElementById('normalCalc').style.display = 'none';
    document.getElementById('danceDisplay').style.display = 'block';
    initDancingButtons();
    startInactivityTimer();
}

function initDancingButtons() {
    const container = document.getElementById('dancingButtons');
    const containerRect = container.getBoundingClientRect();
    
    buttons.forEach((btn, index) => {
        const button = document.createElement('button');
        button.className = 'dancing-btn ' + btn.class;
        button.textContent = btn.value;
        button.style.left = Math.random() * (containerRect.width - 80) + 'px';
        button.style.top = (Math.random() * (containerRect.height - 200) + 150) + 'px';
        button.style.animationDelay = (index * 0.2) + 's';
        
        button.addEventListener('click', () => {
            handleButtonClick(btn);
            resetInactivityTimer();
        });
        container.appendChild(button);
        
        moveButton(button, containerRect);
    });
}

function handleButtonClick(btn) {
    if (btn.value === 'AC') {
        display.value = '';
    } else if (btn.value === '⌫') {
        display.value = display.value.slice(0, -1);
    } else if (btn.value === '=') {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = 'Error';
        }
    } else {
        display.value += btn.action || btn.value;
    }
}

function moveButton(button, containerRect) {
    setInterval(() => {
        const newX = Math.random() * (containerRect.width - 80);
        const newY = Math.random() * (containerRect.height - 200) + 150;
        button.style.left = newX + 'px';
        button.style.top = newY + 'px';
    }, 3000 + Math.random() * 2000);
}

function startInactivityTimer() {
    inactivityTimer = setTimeout(() => {
        document.getElementById('danceDisplay').classList.add('faded');
    }, 3000);
}

function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    document.getElementById('danceDisplay').classList.remove('faded');
    startInactivityTimer();
}
