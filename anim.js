window.addEventListener("load", function() {

const c = document.getElementById("myCanvas");
const ctx = c.getContext("2d");

const maxFrames = 60;
let currentFrame = 0;
let animationStarted = false;

// Each text is an object
const texts = [
    { label: 'TEAM', x: c.width / 3 + 50,       y: c.height / 2, delay: 0,  color: '#e63946' },
    { label: '48',   x: (c.width / 3) * 2 - 50, y: c.height / 2, delay: 30, color: '#457b9d' },
];

// Simple underline shape object
const line = { y: c.height / 2 + 40, width: 0, color: '#a8dadc' };

function getScale(progress) {
    if (progress < 0.5) {
        return 1 + (progress * 2) * 0.8;
    } else {
        return 1.8 - ((progress - 0.5) * 2) * 0.8;
    }
}

function draw() {
    // Background
    ctx.fillStyle = '#1d3557';
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    texts.forEach(t => {
        const animFrame = Math.max(0, currentFrame - t.delay);
        const progress = Math.min(1, animFrame / maxFrames);
        const fontSize = 100 * getScale(progress);
        ctx.font = `bold ${fontSize}px Arial`;
        ctx.fillStyle = t.color;
        ctx.fillText(t.label, t.x, t.y);
    });

    // Draw the underline
    ctx.fillStyle = line.color;
    ctx.beginPath();
    ctx.moveTo(c.width / 3 - 100, line.y);
    ctx.lineTo(c.width / 3 - 100 + line.width, line.y);
    ctx.lineWidth = 5;
    ctx.strokeStyle = line.color;
    ctx.stroke();
}

function animate() {
    if (animationStarted) {
        currentFrame++;
        // line.width = Math.min(200, (currentFrame  / (maxFrames / 2)) * 200);
        line.width +=5;
    }
    draw();

    if (animationStarted && currentFrame < maxFrames + 30) {
        requestAnimationFrame(animate);
    } else if (animationStarted) {
        animationStarted = false;
        currentFrame = 0;
    } else {
        requestAnimationFrame(animate);
    }
}

draw();
animate();

setTimeout(function() {
    animationStarted = true;
    currentFrame = 0;
}, 500);

});
