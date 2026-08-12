export function isValidBoard(board) {
  // Check rows
  for (let r = 0; r < 9; r++) {
    const seen = new Set();
    for (let c = 0; c < 9; c++) {
      const v = board[r][c];
      if (!v) continue;
      if (v < 1 || v > 9 || seen.has(v)) return false;
      seen.add(v);
    }
  }
  
  // Check columns
  for (let c = 0; c < 9; c++) {
    const seen = new Set();
    for (let r = 0; r < 9; r++) {
      const v = board[r][c];
      if (!v) continue;
      if (v < 1 || v > 9 || seen.has(v)) return false;
      seen.add(v);
    }
  }
  
  // Check 3x3 boxes
  for (let br = 0; br < 3; br++) {
    for (let bc = 0; bc < 3; bc++) {
      const seen = new Set();
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const v = board[br * 3 + r][bc * 3 + c];
          if (!v) continue;
          if (v < 1 || v > 9 || seen.has(v)) return false;
          seen.add(v);
        }
      }
    }
  }
  
  return true;
}

export function getValidationErrors(board) {
  const invalidCells = new Set();
  
  const markInvalid = (r, c) => invalidCells.add(`${r}-${c}`);
  
  // Check rows
  for (let r = 0; r < 9; r++) {
    const seen = new Map();
    for (let c = 0; c < 9; c++) {
      const v = board[r][c];
      if (!v) continue;
      if (v < 1 || v > 9) {
        markInvalid(r, c);
        continue;
      }
      if (seen.has(v)) {
        markInvalid(r, c);
        markInvalid(r, seen.get(v));
      } else {
        seen.set(v, c);
      }
    }
  }
  
  // Check columns
  for (let c = 0; c < 9; c++) {
    const seen = new Map();
    for (let r = 0; r < 9; r++) {
      const v = board[r][c];
      if (!v) continue;
      if (v < 1 || v > 9) {
        markInvalid(r, c);
        continue;
      }
      if (seen.has(v)) {
        markInvalid(r, c);
        markInvalid(seen.get(v), c);
      } else {
        seen.set(v, r);
      }
    }
  }
  
  // Check 3x3 boxes
  for (let br = 0; br < 3; br++) {
    for (let bc = 0; bc < 3; bc++) {
      const seen = new Map();
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const row = br * 3 + r;
          const col = bc * 3 + c;
          const v = board[row][col];
          if (!v) continue;
          if (v < 1 || v > 9) {
            markInvalid(row, col);
            continue;
          }
          if (seen.has(v)) {
            const [prevRow, prevCol] = seen.get(v);
            markInvalid(row, col);
            markInvalid(prevRow, prevCol);
          } else {
            seen.set(v, [row, col]);
          }
        }
      }
    }
  }
  
  return invalidCells;
}