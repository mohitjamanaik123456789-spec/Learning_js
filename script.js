function getComputerChoice() {
  let Game = ["rock", "paper", "scissors"];
  let index = Math.floor(Math.random() * 3);
  return Game[index];
}

function getHumanChoice() {
  let site = prompt("Enter your required choice :" );
  return site;
}

function playGame() {
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
humanChoice = humanChoice.toLowerCase();

console.log(`You choose: ${humanChoice}`);
console.log(`Computer choose: ${computerChoice}`);

if(humanChoice === computerChoice){
  console.log("It's a tie!");
} else if(
  (humanChoice === "rock"     && computerChoice ==="scissors") ||
  (humanChoice === "scissors" && computerChoice ==="paper")    ||
  (humanChoice === "paper"    && computerChoice ==="rock")
) {
  humanScore++;
  console.log("You win this round!");
} else {
  computerScore++;
  console.log("Computer win this round!");
}

console.log(`Score → You: ${humanScore}, Computer: ${computerScore}`);
}


  for(let i = 1; i <= 5; i++) {
    console.log(`\n Round ${i}`);
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice)
  }

  console.log("\n====== GAME OVER ======");
  if(humanScore > computerScore) {
    console.log(`You win the game! Final Score: ${humanScore}, ${computerScore}`);
  } else if(computerScore > humanScore) {
    console.log(`Computer wins the game! Final Score: ${humanScore}, ${computerScore}`);
  } else {
    console.log(`It's a tie game! Final Score: ${humanScore}, ${computerScore}`);
  }   
}

playGame()

