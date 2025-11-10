let humanScore = 0;
let computerScore = 0;


playGame();

function getComputerChoice() {
    const computerChoice = ["rock", "paper", "scissor"];
    const randomindex = Math.floor(Math.random() * 3);
    return computerChoice[randomindex];
}

function getHumanChoice() {
    let humanChoice = prompt("");
    return humanChoice;
}


function playRound(computerChoice, humanChoice) {
    if (computerChoice == humanChoice) {
        console.log("tie");
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You won!, paper beats rock!");
        humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "scissor") {
        console.log("you won, rock beats scissor");
        humanScore++;
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
        console.log("you won, scisssor beat paper");
        humanScore++;
    } else {
        console.log("you lose");
        computerScore++;
    }
}

function playGame() {
    for (let i = 0; i <= 5; i++) {
        console.log(playRound(getComputerChoice(), getHumanChoice()));
        console.log("human score: " + humanScore);
        console.log("computer score: " + computerScore);
    }
};

