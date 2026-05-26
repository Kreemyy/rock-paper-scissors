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
  const playerChoice = prompt("What's your move?");
  console.log(playerChoice.toLowerCase());

  return playerChoice.toLowerCase;
}

console.log(getComputerChoice());
getHumanChoice();
