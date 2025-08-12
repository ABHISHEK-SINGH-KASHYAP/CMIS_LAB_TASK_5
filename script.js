
const btn = document.getElementById('changeColorBtn');
const colorCodeDisplay = document.getElementById('colorCode');

function getRandomColor() {
    let letters = '0123456789ABCDEF'; 
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

btn.addEventListener('click', function() {
    let randomColor = getRandomColor();
    document.body.style.backgroundColor = randomColor;
    colorCodeDisplay.textContent = "Current Color: " + randomColor;
});
