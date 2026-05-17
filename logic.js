let players = ["x", "o"];
let activePlayer = 0;
let board = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

function checkWinner() {
  for (let i = 0; i < 3; i++) {
    if (board[i][0] === board[i][1] && board[i][1] === board[i][2] && board[i][0] !== null) {
      return board[i][0];
    }
  }

  for (let j = 0; j < 3; j++) {
    if (board[0][j] === board[1][j] && board[1][j] === board[2][j] && board[0][j] !== null) {
      return board[0][j];
    }
  }

  if (board[0][0] === board[1][1] && board[1][1] === board[2][2] && board[0][0] !== null) {
    return board[0][0];
  }
  if (board[0][2] === board[1][1] && board[1][1] === board[2][0] && board[0][2] !== null) {
    return board[0][2];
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

  const winner = checkWinner();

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
