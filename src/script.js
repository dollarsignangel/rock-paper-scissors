function getComputerChoice() {
  const choicePool = ['Rock', 'Paper', 'Scissor'];
  let choiceNumber = Math.floor(Math.random() * 3);
  let choice = choicePool[choiceNumber];
  return choice;
}

function getHumanChoice() {
  let choice;
  while (!choice?.trim()) {
    choice = prompt('Choice: ');
  }
  choice = choice.charAt(0).toUpperCase() + choice.slice(1).toLowerCase();
  return choice;
}

function playGame() {
  function evalChoices(humanChoice, computerChoice) {
    switch (humanChoice) {
      case 'Rock':
        switch (computerChoice) {
          case 'Rock':
            return (winner = 'Draw');
          case 'Paper':
            computerScore++;
            return (winner = 'Computer');
          default:
            humanScore++;
            return (winner = 'Human');
        }

      case 'Paper':
        switch (computerChoice) {
          case 'Paper':
            return (winner = 'Draw');
          case 'Scissors':
            computerScore++;
            return (winner = 'Computer');
          default:
            humanScore++;
            return (winner = 'Human');
        }

      case 'Scissors':
        switch (computerChoice) {
          case 'Scissors':
            return (winner = 'Draw');
          case 'Rock':
            computerScore++;
            return (winner = 'Computer');
          default:
            humanScore++;
            return (winner = 'Human');
        }
    }
  }

  function playRound() {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    console.log(`ROUND ${round}`);
    console.log(`Human choice: ${humanChoice}`);
    console.log(`Computer choice: ${computerChoice}`);
    evalChoices(humanChoice, computerChoice);
    console.log(`Winner of this round: ${winner}`);
    console.log(`Human score: ${humanScore}`);
    console.log(`Computer score: ${computerScore}`);
    console.log();
    round++;
    if (humanScore === 3) {
      return false;
    } else if (computerScore === 3) {
      return false;
    } else {
      return true;
    }
  }

  let humanScore = 0;
  let computerScore = 0;
  let round = 1;
  let winner;

  for (let i = 0; i < 5; i++) {
    if (!playRound()) {
      break;
    }
  }

  if (humanScore > computerScore) {
    console.log(`Human Wins! Score: ${humanScore}`);
  } else if (computerScore > humanScore) {
    console.log(`Computer Wins! Score: ${computerScore}}`);
  } else {
    console.log('They draw!');
  }
}

playGame();
