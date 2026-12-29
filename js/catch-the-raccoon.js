
const gameArea = document.getElementById("game-area");
const raccoon = document.getElementById("raccoon");
const startButton = document.getElementById("start-game");
const gameMessage = document.getElementById("game-message");

const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

let isPlaying = false;
let score = 0;
let timeLeft = 30;

let x = 30;
let y = 100;

let directionX = 1;
let directionY = 1;

let speed = 1.5;

let animationFrame;
let changeDirectionTimer;
let countdownTimer;


// START GAME

startButton.addEventListener("click", startGame);

function startGame() {
    if (isPlaying) return;

    isPlaying = true;
    score = 0;
    timeLeft = 30;

    x = 30;
    y = 100;

    directionX = 1;
    directionY = 1;

    scoreDisplay.textContent = "0 / 10";
    timerDisplay.textContent = "30s";

    gameMessage.style.display = "none";

    raccoon.hidden = false;
    startButton.disabled = true;

    updatePosition();
    moveRaccoon();

    changeDirectionTimer = setInterval(changeDirection, 1200);

    countdownTimer = setInterval(() => {
        timeLeft--;

        timerDisplay.textContent = `${timeLeft}s`;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}


// UPDATE POSITION

function updatePosition() {
    raccoon.style.left = `${x}px`;
    raccoon.style.top = `${y}px`;
}


// CHANGE DIRECTION

function changeDirection() {
    directionX = Math.random() < 0.5 ? -1 : 1;
    directionY = Math.random() < 0.5 ? -1 : 1;
}


// MOVE RACCOON

function moveRaccoon() {
    if (!isPlaying) return;

    const areaWidth = gameArea.clientWidth;
    const areaHeight = gameArea.clientHeight;

    const raccoonWidth = raccoon.offsetWidth;
    const raccoonHeight = raccoon.offsetHeight;

    x += directionX * speed;
    y += directionY * speed;

    if (x <= 0 || x + raccoonWidth >= areaWidth) {
        directionX *= -1;
    }

    if (y <= 0 || y + raccoonHeight >= areaHeight) {
        directionY *= -1;
    }

    x = Math.max(0, Math.min(x, areaWidth - raccoonWidth));
    y = Math.max(0, Math.min(y, areaHeight - raccoonHeight));

    updatePosition();

    animationFrame = requestAnimationFrame(moveRaccoon);
}


// CATCH RACCOON

raccoon.addEventListener("click", () => {
    if (!isPlaying) return;

    score++;

    // UPDATE SCORE ON SCREEN
    scoreDisplay.textContent = `${score} / 10`;

    // NEW RANDOM POSITION
    x = Math.random() * (gameArea.clientWidth - raccoon.offsetWidth);
    y = Math.random() * (gameArea.clientHeight - raccoon.offsetHeight);

    updatePosition();

    // CHECK WIN
    if (score >= 10) {
        winGame();
    }
});


// END GAME

function stopGame() {
    isPlaying = false;

    cancelAnimationFrame(animationFrame);

    clearInterval(changeDirectionTimer);
    clearInterval(countdownTimer);

    raccoon.hidden = true;
    startButton.disabled = false;
}


// TIME OUT

function endGame() {
    stopGame();

    gameMessage.textContent = "Oh no! The raccoon escaped! Try again ♡";
    gameMessage.style.display = "block";

    startButton.textContent = "Try again ✧";
}


// WIN

function winGame() {
    stopGame();

    gameMessage.textContent = "YOU CAUGHT ALL THE RACCOONS! ♡";
    gameMessage.style.display = "block";

    startButton.textContent = "Play again ✧";
}
