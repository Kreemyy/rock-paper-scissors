function getComputerChoice() {
  const computerChoice = Math.random();

  if (computerChoice > 0 && computerChoice <= 1 / 3) {
    return "rock";
  } else if (computerChoice > 1 / 3 && computerChoice <= 2 / 3) {
    return "paper";
  } else if (computerChoice > 2 / 3 && computerChoice < 1) {
    return "scissors";
  }
}

let playerScore = 0;
let computerScore = 0;

function playRound(playerMove) {
  const computerMove = getComputerChoice();
  const roundResult = document.querySelector(".round-result");

  declaration.textContent = "";

  if (playerMove === computerMove) {
    roundResult.textContent = `Tie! You picked ${playerMove}. Computer picked ${computerMove}`;
  } else if (playerMove === "rock" && computerMove === "scissors") {
    roundResult.textContent = `You win! rock beats scissors`;
    playerScore++;
  } else if (playerMove === "paper" && computerMove === "rock") {
    roundResult.textContent = `You win! paper beats rock`;
    playerScore++;
  } else if (playerMove === "scissors" && computerMove === "paper") {
    roundResult.textContent = `You win! scissors beats paper`;
    playerScore++;
  } else {
    roundResult.textContent = `You lose! ${computerMove} beats ${playerMove}`;
    computerScore++;
  }

  const scoreDiv = document.querySelector(".score");
  scoreDiv.textContent = `You ${playerScore} - ${computerScore} Computer`;

  if (playerScore === 5 || computerScore === 5) {
    declareWinner();
  }
}

const declaration = document.querySelector(".declaration");

function declareWinner() {
  if (playerScore > computerScore) {
    declaration.textContent = `First To Five! You Won!`;
  } else {
    declaration.textContent = `First To Five! You Lose!`;
  }

  playerScore = 0;
  computerScore = 0;
}

const rockBtn = document.querySelector(".rock-btn");
const paperBtn = document.querySelector(".paper-btn");
const scissorsBtn = document.querySelector(".scissors-btn");

rockBtn.addEventListener("click", () => {
  playRound("rock");
});
paperBtn.addEventListener("click", () => {
  playRound("paper");
});
scissorsBtn.addEventListener("click", () => {
  playRound("scissors");
});
