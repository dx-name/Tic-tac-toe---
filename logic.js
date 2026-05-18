let players = ["x", "o"];
let activePlayer = 0;
let board = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

function checkWinner(row, col) {
  const player = board[row][col];

  if (board[row][0] === player && board[row][1] === player && board[row][2] === player) {
    return player;
  }

  if (board[0][col] === player && board[1][col] === player && board[2][col] === player) {
    return player;
  }

  if (row === col && board[0][0] === player && board[1][1] === player && board[2][2] === player) {
    return player;
  }

  if ((row + col === 2) && board[0][2] === player && board[1][1] === player && board[2][0] === player) {
    return player;
  }

  return null;
}

function isDraw() {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] === null) {
        return false;
      }
    }
  }
  return true;
}

function click(row, col) {
  if (board[row][col] !== null) return;

  board[row][col] = players[activePlayer];

  renderBoard(board);

  const winner = checkWinner(row, col);
  if (winner) {
    showWinner(activePlayer);
    return;
  }

  if (isDraw()) {
    let header = modalEl.getElementsByTagName("h2")[0];
    header.textContent = "🤝 Ничья! 🤝";
    modalEl.classList.remove("hidden");
    return;
  }

  activePlayer = 1 - activePlayer;
}

function startGame() {
  board = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
  ];
  activePlayer = 0;
  renderBoard(board);
}
