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

function getHumanChoice() {
    let choice = prompt("Enter rock, paper, or scissors:");
    choice = choice.toLowerCase();
    return choice;
}

function playGame() {
    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        let winner;

        if (humanChoice === computerChoice) {
            winner = null;
        } else if (humanChoice === "rock") {
            if (computerChoice === "paper") {
                winner = "computer";
            } else {
                winner = "human";
            }
        } else if (humanChoice === "paper") {
            if (computerChoice === "scissors") {
                winner = "computer";
            } else {
                winner = "human";
            }
        } else if (humanChoice === "scissors") {
            if (computerChoice === "rock") {
                winner = "computer";
            } else {
                winner = "human";
            }
        }
        if (winner === "human") {
            humanScore += 1;
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        } else if (winner === "computer") {
            computerScore += 1;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        } else {
            console.log("It's a tie!");
        }
    }

    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    if (humanScore > computerScore) {
        console.log(`You win the game! ${humanScore} to ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`You lose the game! ${computerScore} to ${humanScore}`);
    } else {
        console.log(`The game is a tie! ${humanScore} to ${computerScore}`);
    }
}

playGame();