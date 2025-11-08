const emojis = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍋', '🍍', '🥝'];
let cards = [...emojis, ...emojis]; // duplicate for pairs
cards.sort(() => Math.random() - 0.5); // shuffle

const gameContainer = document.querySelector(".game-container");
const status = document.getElementById("status");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matches = 0;

// Create cards
cards.forEach(emoji => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.emoji = emoji;
  card.textContent = "❓";
  card.addEventListener("click", flipCard);
  gameContainer.appendChild(card);
});

function flipCard() {
  if (lockBoard || this === firstCard) return;
  
  this.classList.add("flipped");
  this.textContent = this.dataset.emoji;

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  lockBoard = true;

  checkMatch();
}

function checkMatch() {
  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    disableCards();
    matches++;
    if (matches === emojis.length) {
      status.textContent = "🎉 You won!";
    }
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    firstCard.textContent = "❓";
    secondCard.textContent = "❓";
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}
