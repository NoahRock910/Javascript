// Array to store all questions
let questions = [];

// Player states
let player1Time = 60;
let player2Time = 60;
let player1Score = 0;
let player2Score = 0;
let currentAmount = 10;
let player1Timer;
let player2Timer;
let currentPlayerTurn = 1;
let player1QuestionsAnswered = 0;
let player2QuestionsAnswered = 0;

// Load questions from the JSON file
const loadQuestions = async () => {
  try {
    const response = await fetch('questions.json');
    questions = await response.json();
  } catch (error) {
    console.error("Error loading questions:", error);
  }
};

// Randomly select a question
const getRandomQuestion = () => {
  if (questions.length > 0) {
    const randomIndex = Math.floor(Math.random() * questions.length);
    return questions.splice(randomIndex, 1)[0];
  }
  return null;
};

// Display question and possible answers
const displayQuestion = (questionData) => {
  if (!questionData) return;
  
  document.getElementById('question-text').textContent = questionData.question;
  const answerButtons = document.querySelectorAll('.answer-btn');

  questionData.answers.forEach((answer, index) => {
    answerButtons[index].textContent = answer;
    answerButtons[index].onclick = () => checkAnswer(index, questionData.correct);
  });
};

// Check if the selected answer is correct
const checkAnswer = (selectedAnswerIndex, correctAnswerIndex) => {
  const currentPlayer = getCurrentPlayer();

  if (selectedAnswerIndex === correctAnswerIndex) {
    if (currentPlayer === 1) {
      player1Score++;
      document.getElementById("player1-score-display").textContent = player1Score;
      player1QuestionsAnswered++;
    } else {
      player2Score++;
      document.getElementById("player2-score-display").textContent = player2Score;
      player2QuestionsAnswered++;
    }
  }

  if (player1QuestionsAnswered === 5 && player2QuestionsAnswered === 5) {
    endGame();
  } else {
    displayQuestion(getRandomQuestion());
  }
};

// Get the current player
const getCurrentPlayer = () => currentPlayerTurn;

// Switch to the next player
const switchPlayer = () => {
  if (currentPlayerTurn === 1) {
    clearInterval(player1Timer);
    startPlayer2Timer();
    currentPlayerTurn = 2;
  } else {
    clearInterval(player2Timer);
    endGame();
  }
};

// Start the game with custom time
const startGameWithCustomTime = async () => {
  let userTime = parseInt(document.getElementById("custom-time").value, 10);

  if (isNaN(userTime) || userTime < 10 || userTime > 300) {
    alert("Please enter a valid time between 10 and 300 seconds.");
    return;
  }

  player1Time = userTime;
  player2Time = userTime;

  document.getElementById("player1-time").textContent = player1Time;
  document.getElementById("player2-time").textContent = player2Time;

  await startGame();
};

// Start the game
const startGame = async () => {
  await loadQuestions();

  const randomAmountOptions = [10, 20, 50, 100];
  currentAmount = randomAmountOptions[Math.floor(Math.random() * randomAmountOptions.length)];
  document.getElementById("random-amount").textContent = `€${currentAmount}`;

  player1Score = 0;
  player2Score = 0;
  player1QuestionsAnswered = 0;
  player2QuestionsAnswered = 0;
  
  document.getElementById("player1-score-display").textContent = player1Score;
  document.getElementById("player2-score-display").textContent = player2Score;
  document.getElementById("play-again-button").style.display = "none";
  document.getElementById("timeDiv").style.display = "none";

  startPlayer1Timer();
  displayQuestion(getRandomQuestion());
};

// Start Player 1's timer
const startPlayer1Timer = () => {
  player1Timer = setInterval(() => {
    if (player1Time > 0) {
      player1Time--;
      document.getElementById("player1-time").textContent = player1Time;
    }

    if (player1QuestionsAnswered === 5 || player1Time <= 0) {
      clearInterval(player1Timer);
      switchPlayer();
    }
  }, 1000);
};

// Start Player 2's timer
const startPlayer2Timer = () => {
  player2Timer = setInterval(() => {
    if (player2Time > 0) {
      player2Time--;
      document.getElementById("player2-time").textContent = player2Time;
    }

    if (player2QuestionsAnswered === 5 || player2Time <= 0) {
      clearInterval(player2Timer);
      endGame();
    }
  }, 1000);
};

// End the game and determine the winner
const endGame = () => {
  let winnerMessage = "";
  
  if (player1QuestionsAnswered === 5 && player2QuestionsAnswered === 5) {
    winnerMessage = player1Time > player2Time 
      ? `Player 1 wins! Winnings: €${player1Time * currentAmount}`
      : `Player 2 wins! Winnings: €${player2Time * currentAmount}`;
  } else {
    winnerMessage = "No winner. Time ran out!";
  }

  document.getElementById("end-game-message").textContent = winnerMessage;
  document.getElementById("play-again-button").style.display = "block";
};

// Restart game
const playAgain = () => {
  currentPlayerTurn = 1;
  document.getElementById("end-game-message").textContent = '';
  document.getElementById("play-again-button").style.display = "none";
  startGameWithCustomTime();
};