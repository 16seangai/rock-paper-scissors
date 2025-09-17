let humanScore = 0;
let computerScore = 0;
let gameOver = false;

// Set initial scores in the DOMs
let humanScoreDisplay = document.querySelector("#humanScore");
let computerScoreDisplay = document.querySelector("#computerScore");
humanScoreDisplay.textContent = `Human Score: ${humanScore}`;
computerScoreDisplay.textContent = `Computer Score: ${computerScore}`;

function getComputerChoice() {
    const r = Math.random();
    let choice;

    if (r < 1/3) {
        choice = "rock";
    } else if (r < 2/3) {
        choice = "paper";
    } else {
        choice = "scissors";
    }

    return choice;
}

let choices = document.querySelector('.container');
choices.addEventListener('click', (event) => {
    if (gameOver) {
        return;
    }

    let target = event.target;

    switch(target.id) {
        case 'rock':
            playRound('rock', getComputerChoice());
            break;
        case 'paper':
            playRound('paper', getComputerChoice());
            break;
        case 'scissors':
            playRound('scissors', getComputerChoice());
            break;
    }
});

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let winner;

   if (humanChoice === computerChoice) {
        winner = null;
    } else if (humanChoice === "rock") {
        winner = (computerChoice === "paper") ? "computer" : "human";
    } else if (humanChoice === "paper") {
        winner = (computerChoice === "scissors") ? "computer" : "human";
    } else if (humanChoice === "scissors") {
        winner = (computerChoice === "rock") ? "computer" : "human";
    }

    let recentRoundDisplay = document.querySelector("#recentRound");
    if (winner === "human") {
        humanScore++;
        recentRoundDisplay.textContent = `You Win! ${humanChoice} beats ${computerChoice}.`;
        humanScoreDisplay.textContent = `Human Score: ${humanScore}`;
    } else if (winner === "computer") {
        computerScore++;
        recentRoundDisplay.textContent = `You Lose! ${computerChoice} beats ${humanChoice}.`;
        computerScoreDisplay.textContent = `Computer Score: ${computerScore}`;
    } else {
        recentRoundDisplay.textContent = `It's a tie!`;
    }

    if (humanScore >= 5 || computerScore >= 5) {
        gameOver = true;
        if (humanScore >= 5) {
            recentRoundDisplay.textContent = "Game Over. You Win!";
        } else {
            recentRoundDisplay.textContent = "Game Over. You Lose!";
        }
    }
}