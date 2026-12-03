const moods = [
    { name: 'Lavender haze', color: '#f3f5ff' },
    { name: 'Peachy morning', color: '#fff1e9' },
    { name: 'Mint condition', color: '#eaf8f1' },
    { name: 'Buttercup glow', color: '#fff8df' },
    { name: 'Rosewater', color: '#fff0f3' }
];

const button = document.querySelector('#change-color');
const colorLabel = document.querySelector('#color-label');
let currentMood = 0;

button.addEventListener('click', () => {
    currentMood = (currentMood + 1) % moods.length;
    const mood = moods[currentMood];

    document.documentElement.style.setProperty('--page-background', mood.color);
    colorLabel.textContent = `Current mood: ${mood.name}`;
});