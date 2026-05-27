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

function getHumanChoice() {
  return prompt("What's your move?");
}

function playGame() {
  let playerScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    const playerMove = humanChoice.toLowerCase();
    const computerMove = computerChoice;

    if (playerMove === "rock") {
      if (computerMove === "rock") {
        console.log(`Tie. You picked rock. Computer picked rock`);
      } else if (computerMove === "paper") {
        console.log(`You lose! paper beats rock`);
        computerScore++;
      } else if (computerMove === "scissors") {
        console.log("You win! rock beats scissors");
        playerScore++;
      }
    } else if (playerMove === "paper") {
      if (computerMove === "rock") {
        console.log(`You win! paper beats rock`);
        playerScore++;
      } else if (computerMove === "paper") {
        console.log(`Tie. You picked paper. Computer picked paper`);
      } else if (computerMove === "scissors") {
        console.log("You lose! scissors beats paper");
        computerScore++;
      }
    } else if (playerMove === "scissors") {
      if (computerMove === "rock") {
        console.log(`You lose! rock beats scissors`);
        computerScore++;
      } else if (computerMove === "paper") {
        console.log(`You win! scissors beats paper`);
        playerScore++;
      } else if (computerMove === "scissors") {
        console.log(`Tie. You picked scissors. Computer picked scissors`);
      }
    }
  }

  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  let score = `You ${playerScore} - ${computerScore} Computer`;
  console.log(score);
  if (playerScore > computerScore) {
    console.log("You win!");
  } else if (playerScore < computerScore) {
    console.log("You lose!");
  } else if (playerScore === computerScore) {
    console.log("Tie");
  }
}

playGame();
