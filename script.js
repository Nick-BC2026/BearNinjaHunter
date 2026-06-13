// 1. Declare data outside functions so they persist across clicks
const choices = ["Bear", "Ninja", "Hunter"];
let playerWins = 0;
let computerWins = 0;

// DOM Elements
const btnBear = document.getElementById("btn-bear");
const btnNinja = document.getElementById("btn-ninja");
const btnHunter = document.getElementById("btn-hunter");
const btnPlayAgain = document.getElementById("btn-play-again");

const resultsContainer = document.getElementById("results-container");
const roundResultText = document.getElementById("round-result-text");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");

// 2. Use a function declaration to organize your game logic
function playGame(playerChoice) {
    // Assign computer choice by using a random number to select choice by array index
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];

    let roundWinnerMessage = "";

    // Game Logic to determine the winner
    if (playerChoice === computerChoice) {
        roundWinnerMessage = "It is a tie!";
    } else if (
        (playerChoice === "Bear" && computerChoice === "Ninja") ||
        (playerChoice === "Ninja" && computerChoice === "Hunter") ||
        (playerChoice === "Hunter" && computerChoice === "Bear")
    ) {
        roundWinnerMessage = "You win!";
        playerWins++; // Count Player Wins
    } else {
        roundWinnerMessage = "Computer wins!";
        computerWins++; // Count Computer Wins
    }

    // Display game results
    roundResultText.innerHTML = `You chose ${playerChoice}.<br>The computer chose ${computerChoice}.<br>${roundWinnerMessage}`;
    
    // Display Win counts
    playerScoreEl.textContent = playerWins;
    computerScoreEl.textContent = computerWins;

    // Show the results section
    resultsContainer.classList.remove("hidden");
}

// Button events calling the game function
btnBear.addEventListener("click", function() {
    playGame("Bear");
});

btnNinja.addEventListener("click", function() {
    playGame("Ninja");
});

btnHunter.addEventListener("click", function() {
    playGame("Hunter");
});

// Play again button returns the Initial Page Display
btnPlayAgain.addEventListener("click", function() {
    resultsContainer.classList.add("hidden");
});