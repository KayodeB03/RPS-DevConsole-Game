let roundCount = 0;
let humanPointCount = 0;
let computerPointCount = 0;

function getComputerChoice() {
    let choice = Math.random();

    if (choice < 1 / 3) {
        return "Rock";
    } else if (choice < 2 / 3) {
        return "Paper";
    } else {
        return "Scissors";
    }
}

/*
function getHumanChoice() {
    let playerInput = prompt("Please choose rock, paper, or scissors:");
    return playerInput.toLowerCase();
}
*/

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        gameDisplay.textContent = (
            `It's a tie!
Round: ${roundCount}
Human: ${humanChoice}
Computer: ${computerChoice}
Human Score: ${humanPointCount}
Computer Score: ${computerPointCount}`
        );
    } else if (
        (humanChoice === "Rock" && computerChoice === "Scissors") ||
        (humanChoice === "Paper" && computerChoice === "Rock") ||
        (humanChoice === "Scissors" && computerChoice === "Paper")
    ) {
        humanPointCount++;
        gameDisplay.textContent = (
            `You Win!
Round: ${roundCount}
Human: ${humanChoice}
Computer: ${computerChoice}
Human Score: ${humanPointCount}
Computer Score: ${computerPointCount}`
        );
    } else {
    computerPointCount++;
        gameDisplay.textContent = (
            `You Lose!
Round: ${roundCount}
Human: ${humanChoice}
Computer: ${computerChoice}
Human Score: ${humanPointCount}
Computer Score: ${computerPointCount}`
        );

}
}

function disableButtons() {
    rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;
}

function playGame() {
        if (humanPointCount >= 5 || computerPointCount >= 5) {
            displayFinalResults();
            disableButtons();
        }
    }
    
    function displayFinalResults() {
    gameDisplay.textContent = "Final Results";

      if (humanPointCount > computerPointCount) {
        gameDisplay.textContent += "\nYou won the game!";
    } else if (computerPointCount > humanPointCount) {
        gameDisplay.textContent += "\nComputer won the game!";
    } else {
        gameDisplay.textContent += "\nThe game ended in a tie!";
    }

    gameDisplay.textContent += `\nFinal Human Score: ${humanPointCount}`;
    gameDisplay.textContent += `\nFinal Computer Score: ${computerPointCount}`;
}



const gameDisplay = document.createElement("div");
gameDisplay.textContent = `Click the buttons to play Rock, Paper, Scissors!`;

gameDisplay.className = 
    "text-center text-2xl font-bold text-gray-800 mb-8 whitespace-pre-line";

document.body.appendChild(gameDisplay);

const buttonContainer = document.createElement("div");

buttonContainer.className =
    "flex justify-center gap-6";

document.body.appendChild(buttonContainer);


const rockButton = document.createElement("button");
rockButton.textContent = "🪨 Rock";

const paperButton = document.createElement("button");
paperButton.textContent = "📄 Paper";

const scissorsButton = document.createElement("button");
scissorsButton.textContent = "✂️ Scissors";

function styleButton(button) {
    button.className =
        "bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition duration-200 transform hover:scale-105";
}

styleButton(rockButton);
styleButton(paperButton);
styleButton(scissorsButton);


buttonContainer.appendChild(rockButton);
buttonContainer.appendChild(paperButton);
buttonContainer.appendChild(scissorsButton);

document.body.className =
    "min-h-screen bg-gray-100 flex flex-col items-center justify-center";

rockButton.addEventListener("click", () => {
    roundCount++;
    const playerSelection = "Rock";
    const computerChoice = getComputerChoice();
    playRound(playerSelection, computerChoice);
    playGame()
});

paperButton.addEventListener("click", () => {
    roundCount++;
    const playerSelection = "Paper";
    const computerChoice = getComputerChoice();
    playRound(playerSelection, computerChoice);
    playGame()
});

scissorsButton.addEventListener("click", () => {
    roundCount++;
    const playerSelection = "Scissors";
    const computerChoice = getComputerChoice();
    playRound(playerSelection, computerChoice);
    playGame()
});