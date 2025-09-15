const cardNames = [
    "Ace of Hearts", "2 of Hearts", "3 of Hearts", "4 of Hearts", "5 of Hearts", "6 of Hearts",
    "7 of Hearts", "8 of Hearts", "9 of Hearts", "10 of Hearts", "Jack of Hearts", "Queen of Hearts", "King of Hearts",
    "Ace of Diamonds", "2 of Diamonds", "3 of Diamonds", "4 of Diamonds", "5 of Diamonds", "6 of Diamonds",
    "7 of Diamonds", "8 of Diamonds", "9 of Diamonds", "10 of Diamonds", "Jack of Diamonds", "Queen of Diamonds", "King of Diamonds",
    "Ace of Clubs", "2 of Clubs", "3 of Clubs", "4 of Clubs", "5 of Clubs", "6 of Clubs",
    "7 of Clubs", "8 of Clubs", "9 of Clubs", "10 of Clubs", "Jack of Clubs", "Queen of Clubs", "King of Clubs",
    "Ace of Spades", "2 of Spades", "3 of Spades", "4 of Spades", "5 of Spades", "6 of Spades",
    "7 of Spades", "8 of Spades", "9 of Spades", "10 of Spades", "Jack of Spades", "Queen of Spades", "King of Spades"
];

let usedCards = [];
let playerScore = 0;
let dealerScore = 0;
let rounds = 0;
let currentCardIndex;
let nextCardIndex;

const currentCardImg = document.getElementById("current-card");
const currentCardValueDisplay = document.getElementById("current-card-value");
const playerScoreDisplay = document.getElementById("player-score");
const dealerScoreDisplay = document.getElementById("dealer-score");
const historyList = document.getElementById("history-list");

document.getElementById("higher-btn").addEventListener("click", () => guess("higher"));
document.getElementById("lower-btn").addEventListener("click", () => guess("lower"));
document.getElementById("quit-btn").addEventListener("click", resetGame);
document.getElementById("restart-btn").addEventListener("click", startGame);

function getRandomCard() {
    let card;
    do {
        card = Math.floor(Math.random() * 52);
    } while (usedCards.includes(card));
    usedCards.push(card);
    return card;
}

function startGame() {
    usedCards = [];
    playerScore = 0;
    dealerScore = 0;
    rounds = 0;
    playerScoreDisplay.textContent = playerScore;
    dealerScoreDisplay.textContent = dealerScore;
    historyList.innerHTML = "";
    document.getElementById("restart-btn").style.display = "none";

    const higherBtn = document.getElementById("higher-btn");
    const lowerBtn = document.getElementById("lower-btn");

    higherBtn.disabled = false;
    lowerBtn.disabled = false;

    higherBtn.classList.remove("disabled-btn");
    lowerBtn.classList.remove("disabled-btn");

    // Show the blank card image at the start of the game
    document.getElementById("blank-card").style.display = "block";

    // Get the first card
    currentCardIndex = getRandomCard();
    updateCardDisplay();
}

function updateCardDisplay() {
    currentCardImg.src = `cardsCool/${currentCardIndex + 1}.jpg`;
    currentCardValueDisplay.textContent = `Current Card: ${cardNames[currentCardIndex]}`;
}

function guess(choice) {

    nextCardIndex = getRandomCard();
    let result = compareCards(currentCardIndex, nextCardIndex, choice);

    const historyItem = document.createElement("li");
    historyItem.textContent = `${cardNames[currentCardIndex]} vs ${cardNames[nextCardIndex]} - ${result}`;
    historyList.appendChild(historyItem);

    if (result === "Player Wins") {
        playerScore++;
        //correct.play()
    } else if (result === "Dealer Wins") {
        dealerScore++;
        //incorrect.play()
    }

    playerScoreDisplay.textContent = playerScore;
    dealerScoreDisplay.textContent = dealerScore;

    currentCardIndex = nextCardIndex;
    updateCardDisplay();

    rounds++;  
    document.getElementById("round").textContent = `Round: ${rounds}`; // Update round number in UI
    console.log("Round number updated:", rounds); // Debugging

    if (rounds >= 5) { 
        console.log("Calling endGame() now...");
        endGame();
    }
}

function compareCards(card1, card2, choice) {
    let value1 = (card1 % 13) + 1;
    let value2 = (card2 % 13) + 1;
    
    // Handling special Ace logic (red Ace is low, black Ace is high)
    if (value1 === 1) value1 = (Math.floor(card1 / 26) === 0) ? 14 : 1;
    if (value2 === 1) value2 = (Math.floor(card2 / 26) === 0) ? 14 : 1;

    let color1 = Math.floor(card1 / 26) === 0 ? "red" : "black";
    let color2 = Math.floor(card2 / 26) === 0 ? "red" : "black";
    
    if (value1 === value2) {
        return color1 === color2 ? "Draw" : color1 === "black" ? "Dealer Wins" : "Player Wins";
    }
    
    let higher = value2 > value1;
    return (choice === "higher" && higher) || (choice === "lower" && !higher) ? "Player Wins" : "Dealer Wins";
}

function endGame() {
    const higherBtn = document.getElementById("higher-btn");
    const lowerBtn = document.getElementById("lower-btn");

    higherBtn.disabled = true;
    lowerBtn.disabled = true;

    higherBtn.classList.add("disabled-btn");
    lowerBtn.classList.add("disabled-btn");

    document.getElementById("restart-btn").style.display = "block";
    document.getElementById("restart-btn").style.padding = "10px 20px";
    document.getElementById("restart-btn").style.marginLeft = "auto";
    document.getElementById("restart-btn").style.marginRight = "auto";

    // Hide the blank card image when the game ends
    document.getElementById("blank-card").style.display = "none";

    checkAndPlayAudio();
}

function resetGame() {
    alert("Game Over!");
    startGame();
}

function checkAndPlayAudio() {
    const win = document.getElementById("win");
    const lose = document.getElementById("lose");

    if (playerScore > dealerScore) {
        win.play();
    } else if (dealerScore > playerScore) {
        lose.play();
    }
}

startGame();