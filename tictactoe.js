const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const modeSelect = document.querySelectorAll("input[name='mode']");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let running = true;
let gameMode = "2p"; // default: 2 players

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // columns
  [0,4,8], [2,4,6]           // diagonals
];

function handleCellClick(e) {
  const index = e.target.getAttribute("data-index");
  if (board[index] !== "" || !running) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    running = false;
  } else if (board.every(cell => cell !== "")) {
    statusText.textContent = "🤝 It's a Draw!";
    running = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    // If playing vs AI and it's O's turn
    if (gameMode === "ai" && currentPlayer === "O" && running) {
      setTimeout(aiMove, 500); // delay for realism
    }
  }
}

function checkWinner() {
  return winConditions.some(condition => {
    return condition.every(index => board[index] === currentPlayer);
  });
}

function aiMove() {
  // pick random empty cell
  let emptyCells = board.map((val, idx) => val === "" ? idx : null).filter(v => v !== null);
  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  board[randomIndex] = "O";
  cells[randomIndex].textContent = "O";

  if (checkWinner()) {
    statusText.textContent = `🤖 AI (O) Wins!`;
    running = false;
  } else if (board.every(cell => cell !== "")) {
    statusText.textContent = "🤝 It's a Draw!";
    running = false;
  } else {
    currentPlayer = "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;
  currentPlayer = "X";
  statusText.textContent = `Player X's Turn`;
  cells.forEach(cell => (cell.textContent = ""));
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);

// Change game mode
modeSelect.forEach(radio => {
  radio.addEventListener("change", e => {
    gameMode = e.target.value;
    resetGame();
  });
});
