let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choice = Math.random();
    if (choice < 0.33) {
        return "rock";
    } else if (choice > 0.66) {
        return "paper";
    }
    return "scissors";
}

function getHumanChoice() {
    let playerInput = prompt("Please choose rock, paper, or scissors:");
    return playerInput.toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(
            `It's a tie!
Human: ${humanChoice}
Computer: ${computerChoice}
Human Score: ${humanScore}
Computer Score: ${computerScore}`);
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log(
            `You Win!
Human: ${humanChoice}
Computer: ${computerChoice}
Human Score: ${humanScore}
Computer Score: ${computerScore}`);
    } else {
    computerScore++;
        console.log(
            `You Lose!
Human: ${humanChoice}
Computer: ${computerChoice}
Human Score: ${humanScore}
Computer Score: ${computerScore}`);

}
}

    function playGame() {
    for (let round = 1; round <= 5; round++) {
        console.log(`Round ${round}`);

        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        

        playRound(humanChoice, computerChoice);
    }

    console.log("Final Results");

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer won the game!");
    } else {
        console.log("The game ended in a tie!");
    }

    console.log(`Final Human Score: ${humanScore}`);
    console.log(`Final Computer Score: ${computerScore}`);
}

playGame();