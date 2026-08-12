export function cloneBoard(board) {
  return board.map(row => [...row]);
}

export function findEmptyCell(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) return [r, c];
    }
  }
  return null;
}

export function getHint(board, solution) {
  const emptyCells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        emptyCells.push([r, c, solution[r][c]]);
      }
    }
  }
  
  if (emptyCells.length === 0) return null;
  
  // Return a random empty cell with its solution
  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[randomIndex];
}

export function isBoardComplete(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) return false;
    }
  }
  return true;
}