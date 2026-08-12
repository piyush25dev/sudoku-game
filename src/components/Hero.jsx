import { useEffect, useMemo, useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";

const SAMPLE_PUZZLES = [
  [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
  ],
  [
    [0, 2, 0, 6, 0, 8, 0, 0, 0],
    [5, 8, 0, 0, 0, 9, 7, 0, 0],
    [0, 0, 0, 0, 4, 0, 0, 0, 0],
    [3, 7, 0, 0, 0, 0, 5, 0, 0],
    [6, 0, 0, 0, 0, 0, 0, 0, 4],
    [0, 0, 8, 0, 0, 0, 0, 1, 3],
    [0, 0, 0, 0, 2, 0, 0, 0, 0],
    [0, 0, 9, 8, 0, 0, 0, 3, 6],
    [0, 0, 0, 3, 0, 6, 0, 9, 0],
  ],
  [
    [0, 0, 0, 2, 6, 0, 7, 0, 1],
    [6, 8, 0, 0, 7, 0, 0, 9, 0],
    [1, 9, 0, 0, 0, 4, 5, 0, 0],
    [8, 2, 0, 1, 0, 0, 0, 4, 0],
    [0, 0, 4, 6, 0, 2, 9, 0, 0],
    [0, 5, 0, 0, 0, 3, 0, 2, 8],
    [0, 0, 9, 3, 0, 0, 0, 7, 4],
    [0, 4, 0, 0, 5, 0, 0, 3, 6],
    [7, 0, 3, 0, 1, 8, 0, 0, 0],
  ],
];

const DIFFICULTY_LABELS = ["Easy", "Medium", "Hard"];

function clone(board) {
  return board.map((row) => row.slice());
}

function isValidBoard(board) {
  for (let r = 0; r < 9; r++) {
    const seen = new Set();
    for (let c = 0; c < 9; c++) {
      const v = board[r][c];
      if (!v) continue;
      if (v < 1 || v > 9 || seen.has(v)) return false;
      seen.add(v);
    }
  }
  for (let c = 0; c < 9; c++) {
    const seen = new Set();
    for (let r = 0; r < 9; r++) {
      const v = board[r][c];
      if (!v) continue;
      if (v < 1 || v > 9 || seen.has(v)) return false;
      seen.add(v);
    }
  }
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

function getValidationErrors(board) {
  const invalidKeys = new Set();

  const markInvalid = (r, c) => invalidKeys.add(`${r}-${c}`);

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

  return invalidKeys;
}

export default function Hero() {
  const [difficultyIndex, setDifficultyIndex] = useState(0);
  const initial = useMemo(() => clone(SAMPLE_PUZZLES[difficultyIndex]), [difficultyIndex]);
  const [board, setBoard] = useState(() => clone(initial));
  const [startTime, setStartTime] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
      setStartTime(Date.now());
  }, [resetCount]);

  useEffect(() => {
    const t = setInterval(() => setElapsed(Date.now() - startTime), 500);
    return () => clearInterval(t);
  }, [startTime]);

  const handleReset = () => {
    setBoard(clone(initial));
    setResetCount((prev) => prev + 1);
  };

  const handleLoadPuzzle = () => {
    const nextIndex = (difficultyIndex + 1) % SAMPLE_PUZZLES.length;
    setDifficultyIndex(nextIndex);
    setBoard(clone(SAMPLE_PUZZLES[nextIndex]));
    setResetCount((prev) => prev + 1);
  };

  const handleSelectDifficulty = (index) => {
    setDifficultyIndex(index);
    setBoard(clone(SAMPLE_PUZZLES[index]));
    setResetCount((prev) => prev + 1);
  };

  const handleChange = (r, c, val) => {
    const num = parseInt(val || "0", 10);
    if (val === "") {
      const next = clone(board);
      next[r][c] = 0;
      setBoard(next);
      return;
    }
    if (Number.isNaN(num) || num < 1 || num > 9) return;
    const next = clone(board);
    next[r][c] = num;
    setBoard(next);
  };

  const invalidCells = useMemo(() => getValidationErrors(board), [board]);

  const isComplete = useMemo(() => {
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) if (!board[r][c]) return false;
    return invalidCells.size === 0 && isValidBoard(board);
  }, [board, invalidCells]);

  return (
    <Box sx={{ px: 2, py: 3 }}>
      <Box>
          <Typography variant="h5">Select Variants</Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              py: 2,
              gap: 2,
            }}
          >
            {DIFFICULTY_LABELS.map((label, index) => (
              <Button
                key={label}
                variant={difficultyIndex === index ? "contained" : "outlined"}
                color={difficultyIndex === index ? "primary" : "inherit"}
                onClick={() => handleSelectDifficulty(index)}
              >
                {label}
              </Button>
            ))}
          </Box>
        </Box>
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 2, alignItems: "center" }}>
        <Button variant="outlined" color="error" onClick={handleReset}>Reset</Button>
        <Button variant="outlined" onClick={handleLoadPuzzle}>Load Another Puzzle</Button>
        <Typography variant="h6" sx={{ ml: 2 }}>Timer: {Math.floor(elapsed / 1000)}s</Typography>
        {isComplete && (
          <Typography variant="h6" color="success.main">Solved! ✅</Typography>
        )}
      </Box>

      {isComplete ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "300px",
          }}
        >
          <Typography
            variant="h4"
            color="success.main"
            sx={{ fontWeight: "bold", textAlign: "center" }}
          >
            🎉 Congratulations! 🎉
            <br />
            You solved the Sudoku!
          </Typography>
        </Box>
      ) : (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box
            sx={{
              border: "2px solid #333",
              display: "inline-block",
              p: 1,
              background: "#fafafa",
              borderRadius: 2,
            }}
          >
            {board.map((row, r) => (
            <Box
              key={r}
              sx={{
                display: "flex",
                borderBottom:
                  r % 3 === 2 && r !== 8 ? "2px solid #333" : "0px solid #ccc",
              }}
            >
              {row.map((cell, c) => {
                const given = SAMPLE_PUZZLES[difficultyIndex][r][c] !== 0;
                const isInvalid = invalidCells.has(`${r}-${c}`);
                return (
                  <Box
                    key={`${r}-${c}`}
                    sx={{
                      p: { xs: 0.2, sm: 0.4, md: 0.6 },
                      borderRight:
                        c % 3 === 2 && c !== 8
                          ? "2px solid #333"
                          : "0px solid #ccc",
                    }}
                  >
                    <TextField
                      value={cell === 0 ? "" : cell}
                      onChange={(e) =>
                        handleChange(
                          r,
                          c,
                          e.target.value.replace(/[^0-9]/g, ""),
                        )
                      }
                      inputProps={{
                        maxLength: 1,
                        style: { textAlign: "center", width: 36 },
                      }}
                      size="small"
                      disabled={given}
                      error={isInvalid}
                      helperText={isInvalid ? "Conflict" : ""}
                      FormHelperTextProps={{
                        sx: { fontSize: 10, margin: 0, lineHeight: 1.2 },
                      }}
                      sx={{
                        background: given ? "#e0e0e0" : "white",
                        width: "100%",
                        "& .MuiInputBase-input": {
                          textAlign: "center",
                          padding: { xs: 0, sm: 1, md: 3 },
                          height: "100%",
                        },
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}