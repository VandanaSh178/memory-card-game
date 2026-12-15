const emojis = ["🍎", "🍌", "🍒", "🍇", "🍉", "🍋", "🍍", "🥝"];
const gameContainer = document.querySelector(".game-container");
const status = document.getElementById("status");
const restartButton = document.getElementById("restart");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matches = 0;
let mismatchTimer = null;

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function flipCard(event) {
  const card = event.currentTarget;
  if (lockBoard || card === firstCard || card.classList.contains("matched")) return;

  card.classList.add("flipped");
  card.textContent = card.dataset.emoji;
  card.setAttribute("aria-label", `Revealed ${card.dataset.emoji}`);

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  lockBoard = true;

  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    firstCard.setAttribute("aria-label", `Matched ${firstCard.dataset.emoji}`);
    secondCard.setAttribute("aria-label", `Matched ${secondCard.dataset.emoji}`);
    firstCard.disabled = true;
    secondCard.disabled = true;
    matches++;
    status.textContent = matches === emojis.length
      ? "🎉 You won! All pairs matched."
      : `Great match! ${matches} of ${emojis.length} pairs found.`;
    resetTurn();
    return;
  }

  const cardA = firstCard;
  const cardB = secondCard;
  mismatchTimer = setTimeout(() => {
    [cardA, cardB].forEach(item => {
      item.classList.remove("flipped");
      item.textContent = "❓";
      item.setAttribute("aria-label", "Hidden card");
    });
    mismatchTimer = null;
    resetTurn();
  }, 1000);
}

function startGame() {
  if (mismatchTimer !== null) {
    clearTimeout(mismatchTimer);
    mismatchTimer = null;
  }

  resetTurn();
  matches = 0;
  status.textContent = "Find all matching pairs!";
  gameContainer.replaceChildren();

  shuffle([...emojis, ...emojis]).forEach((emoji, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.emoji = emoji;
    card.textContent = "❓";
    card.setAttribute("aria-label", `Hidden card ${index + 1}`);
    card.addEventListener("click", flipCard);
    gameContainer.appendChild(card);
  });
}

restartButton.addEventListener("click", startGame);
startGame();
