'use strict';

// Variables needed for Game login
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const number = document.querySelector('.number');
const check = document.querySelector('.check');
let message = document.querySelector('.message');
const again = document.querySelector('.again');

// Function to display messages (cleaner code)
const displayMessage = function (msg) {
  message.textContent = msg;
};

////////////////
/// GAME LOGIC
check.addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);

  // No input
  if (!guess) {
    displayMessage('⛔ No number!');
  }
  // Winning condition
  else if (guess === secretNumber) {
    document.querySelector('body').style.backgroundColor = 'green';
    displayMessage('🎉 Correct Answer!');
    number.textContent = secretNumber;

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  }
  // Wrong guess
  else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(guess > secretNumber ? '📈 TOO HIGH!' : '📉 TOO LOW!');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('💥 YOU LOST THE GAME!');
      document.querySelector('.score').textContent = 0;
      check.style.display = 'none';
    }
  }
});

// Reset button
again.addEventListener('click', function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

  displayMessage('Start guessing...');
  document.querySelector('.score').textContent = score;
  number.textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = 'black';
  check.style.display = 'inline-block';
});