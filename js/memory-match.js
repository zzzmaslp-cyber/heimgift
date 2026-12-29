
const memoryBoard = document.getElementById("memory-board");
const matchesDisplay = document.getElementById("matches");
const movesDisplay = document.getElementById("moves");
const messageDisplay = document.getElementById("memory-message");
const restartButton = document.getElementById("restart-button");

// IMAGES
const images = [
    "lino.jpg",
    "raccooon.jpg",
    "junhan.jpg",
    "ivan.jpg",
    "christian.jpg",
    "aliens.jpg"
];

let flippedCards = [];
let matches = 0;
let moves = 0;
let locked = false;

// START GAME
function startGame() {
    memoryBoard.innerHTML = "";

    flippedCards = [];
    matches = 0;
    moves = 0;
    locked = false;

    matchesDisplay.textContent = "0 / 6";
    movesDisplay.textContent = "0";
    messageDisplay.textContent = "Find all the matching pairs! ♡";

    // Create pairs
    let cards = [...images, ...images];

    // Shuffle cards
    cards.sort(() => Math.random() - 0.5);

    // Create HTML cards
    cards.forEach((image) => {
        const card = document.createElement("button");

        card.classList.add("memory-card");
        card.type = "button";
        card.dataset.image = image;
        card.setAttribute("aria-label", "Hidden memory card");

        card.innerHTML = `
            <div class="memory-card-inner">

                <div class="memory-card-front">
                    ✧
                </div>

                <div class="memory-card-back">
                    <img src="../assets/images/memory/${image}" alt="Memory image">
                </div>

            </div>
        `;

        card.addEventListener("click", () => flipCard(card));

        memoryBoard.appendChild(card);
    });
}

// FLIP CARD
function flipCard(card) {
    if (locked) return;
    if (card.classList.contains("flipped")) return;
    if (card.classList.contains("matched")) return;

    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;

        checkMatch();
    }
}

// CHECK MATCH
function checkMatch() {
    const firstCard = flippedCards[0];
    const secondCard = flippedCards[1];

    if (firstCard.dataset.image === secondCard.dataset.image) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;
        matchesDisplay.textContent = `${matches} / 6`;

        flippedCards = [];

        if (matches === 6) {
            winGame();
        }

    } else {

        locked = true;

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            flippedCards = [];
            locked = false;

        }, 1000);
    }
}

// WIN GAME
function winGame() {
    messageDisplay.textContent =
        "YOU FOUND THEM ALL! Congratulations, Heim! ♡";
}

// RESTART
restartButton.addEventListener("click", startGame);

// INITIALIZE
startGame();
