const choiceBtns = document.querySelectorAll('.choice-btn');
const resultsDiv = document.querySelector('div.results');

function getComputerChoice() {
  const choicePool = ['Rock', 'Paper', 'Scissors'];
  let choiceNumber = Math.floor(Math.random() * 3);
  let choice = choicePool[choiceNumber];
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

  function playRound(humanChoice, computerChoice) {
    resultsDiv.innerHTML = `<span style="color: red;">ROUND ${round}</span><br>`;
    resultsDiv.innerHTML += `Human choice: ${humanChoice}<br>`;
    resultsDiv.innerHTML += `Computer choice: ${computerChoice}<br>`;
    evalChoices(humanChoice, computerChoice);
    resultsDiv.innerHTML += `<span style="color: green;">Winner of this round: ${winner}</span><br>`;
    resultsDiv.innerHTML += `Human score: ${humanScore}<br>`;
    resultsDiv.innerHTML += `Computer score: ${computerScore}<br>`;
    round++;

    if (humanScore === 5 || computerScore === 5) {
      endGame();
    }
  }

  function endGame() {
    // 1. Announce the final winner in your results div
    if (humanScore === 5) {
      resultsDiv.innerHTML += `<br><strong style="color: blue;">Human Wins the Game!</strong>`;
    } else {
      resultsDiv.innerHTML += `<br><strong style="color: blue;">Computer Wins the Game!</strong>`;
    }

    // 2. Disable the buttons so the user clearly sees the game is over
    choiceBtns.forEach((btn) => {
      btn.disabled = true;
    });
  }

  let humanScore = 0;
  let computerScore = 0;
  let round = 1;
  let winner;

  choiceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const playerChoice = btn.dataset.choice;
      playRound(playerChoice, getComputerChoice());
    });
  });

  // if (humanScore > computerScore) {
  //   console.log(`Human Wins! Score: ${humanScore}`);
  // } else if (computerScore > humanScore) {
  //   console.log(`Computer Wins! Score: ${computerScore}}`);
  // } else {
  //   console.log('They draw!');
  // }
}

playGame();
