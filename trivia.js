//Trivia CLI
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const triviaQuestions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correctAnswer: 3
  },
  {
    question: "What does CLI stand for?",
    options: ["Command Line Interface", "Computer Logic Input", "Control Line Interface", "Command Link Interface"],
    correctAnswer: 0
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Oracle"],
    correctAnswer: 1
  },
  {
    question: "Which array method is used to transform data?",
    options: ["forEach", "map", "filter", "reduce"],
    correctAnswer: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;
let timeRemaining = 60; 
let gameTimer = null;
let questionStartTime = null;

function startGame() {
  console.clear();
  console.log("=".repeat(50));
  console.log("       WELCOME TO THE TRIVIA CHALLENGE!");
  console.log("=".repeat(50));
  console.log(`\nYou have ${timeRemaining} seconds to answer all questions.`);
  console.log("Let's begin!\n");
  
  startTimer();
  
  setTimeout(() => displayQuestion(), 1000);
}

//Start the countdown timer for the game
function startTimer() {
  gameTimer = setInterval(() => {
    timeRemaining--;
    
    if (timeRemaining <= 0) {
      endGame(true);
    }
  }, 1000);
}

function displayQuestion() {
  if (currentQuestionIndex >= triviaQuestions.length) {
    endGame(false);
    return;
  }
  
  const question = triviaQuestions[currentQuestionIndex];
  questionStartTime = Date.now();
  
  console.log("\n" + "-".repeat(50));
  console.log(`Question ${currentQuestionIndex + 1} of ${triviaQuestions.length}`);
  console.log(`Time Remaining: ${timeRemaining} seconds`);
  console.log("-".repeat(50));
  console.log(`\n${question.question}\n`);
  
  // Display options using array map
  question.options.map((option, index) => {
    console.log(`  ${index}: ${option}`);
  });
  
  console.log("\n");
  promptAnswer();
}

function promptAnswer() {
  rl.question("Enter your answer (0-3): ", (input) => {
    const answer = parseInt(input.trim());
    validateAnswer(answer);
  });
}

function validateAnswer(answer) {
  const question = triviaQuestions[currentQuestionIndex];
  
  // Validate input
  if (isNaN(answer) || answer < 0 || answer > 3) {
    console.log("\n❌ Invalid input! Please enter a number between 0 and 3.\n");
    promptAnswer();
    return;
  }
  
  // Calculate response time
  const responseTime = ((Date.now() - questionStartTime) / 1000).toFixed(1);
  
  // Check if answer is correct
  if (answer === question.correctAnswer) {
    score++;
    console.log("\n✅ Correct! Well done!");
    console.log(`Response time: ${responseTime} seconds`);
  } else {
    console.log("\n❌ Incorrect!");
    console.log(`The correct answer was: ${question.options[question.correctAnswer]}`);
    console.log(`Response time: ${responseTime} seconds`);
  }
  
  // Move to next question
  currentQuestionIndex++;
  setTimeout(() => displayQuestion(), 2000);
}

function endGame(timeOut) {
  clearInterval(gameTimer);
  
  console.log("\n" + "=".repeat(50));
  console.log("              GAME OVER!");
  console.log("=".repeat(50));
  
  if (timeOut) {
    console.log("\n⏰ Time's up!");
  }
  
  // Calculate statistics using array methods
  const totalQuestions = triviaQuestions.length;
  const questionsAnswered = currentQuestionIndex;
  const percentage = ((score / totalQuestions) * 100).toFixed(1);
  
  // Display results
  console.log(`\nYour Score: ${score} out of ${totalQuestions}`);
  console.log(`Questions Answered: ${questionsAnswered}`);
  console.log(`Accuracy: ${percentage}%`);
  
  // Performance feedback using filter
  const correctAnswers = triviaQuestions.filter((_, index) => index < currentQuestionIndex);
  
  if (percentage >= 80) {
    console.log("\n🏆 Excellent work! You're a trivia master!");
  } else if (percentage >= 60) {
    console.log("\n👍 Good job! Keep practicing!");
  } else if (percentage >= 40) {
    console.log("\n📚 Not bad! Room for improvement!");
  } else {
    console.log("\n💪 Keep trying! Practice makes perfect!");
  }
  
  console.log("\n" + "=".repeat(50));
  
  rl.close();
}

//Handle program exit
rl.on('close', () => {
  console.log("\nThank you for playing! Goodbye!\n");
  process.exit(0);
});

// start
console.log("\nInitializing trivia game...\n");
setTimeout(() => {
  rl.question("Press Enter to start the game...", () => {
    startGame();
  });
}, 500);