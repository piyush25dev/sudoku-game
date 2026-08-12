import { useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  AppBar,
  Toolbar,
  Paper,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import SudokuBoard from "./components/SudokuBoard";
import NumberPad from "./components/NumberPad";
import Controls from "./components/Controls";
import Timer from "./components/Timer";
import DifficultySelector from "./components/DifficultySelector";
import GameComplete from "./components/GameComplete";
import GamePaused from "./components/GamePaused"; // Import the new component
import { useSudoku } from "./hooks/useSudoku";
import { SAMPLE_PUZZLES } from "./data/puzzles";
import GridOnIcon from "@mui/icons-material/GridOn";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#9c27b0",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const sudoku = useSudoku();

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (sudoku.gameState !== "playing") return;

      const key = e.key;

      // Handle number keys
      if (key >= "1" && key <= "9") {
        sudoku.handleNumberInput(parseInt(key));
      }

      // Handle backspace/delete
      if (key === "Backspace" || key === "Delete") {
        sudoku.handleNumberInput(0);
      }

      // Handle arrow keys for navigation
      if (sudoku.selectedCell) {
        const [row, col] = sudoku.selectedCell;
        let newRow = row;
        let newCol = col;

        switch (key) {
          case "ArrowUp":
            newRow = Math.max(0, row - 1);
            break;
          case "ArrowDown":
            newRow = Math.min(8, row + 1);
            break;
          case "ArrowLeft":
            newCol = Math.max(0, col - 1);
            break;
          case "ArrowRight":
            newCol = Math.min(8, col + 1);
            break;
          default:
            return;
        }

        sudoku.handleCellSelect(newRow, newCol);
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sudoku]);

  if (sudoku.gameState === "won") {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Container maxWidth="md">
            <GameComplete
              elapsed={sudoku.elapsed}
              hintsUsed={sudoku.hintsUsed}
              mistakes={sudoku.mistakes}
              difficulty={SAMPLE_PUZZLES[sudoku.currentPuzzleIndex].difficulty}
              onNewGame={sudoku.loadNewPuzzle}
            />
          </Container>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          py: { xs: 1, md: 2 },
        }}
      >
        <AppBar
          position="static"
          sx={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            mb: 2,
            boxShadow: "none",
          }}
        >
          <Toolbar>
            <GridOnIcon sx={{ mr: 1, fontSize: 30 }} />
            <Typography
              variant="h5"
              sx={{ flexGrow: 1, fontWeight: "bold", color: "white" }}
            >
              Sudoku Master
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="md">
          <Paper
            elevation={8}
            sx={{
              p: { xs: 2, md: 4 },
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
              position: "relative",
            }}
          >
            <DifficultySelector
              currentIndex={sudoku.currentPuzzleIndex}
              onSelect={sudoku.selectDifficulty}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                mb: 3,
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <Timer
                elapsed={sudoku.elapsed}
                isPaused={sudoku.gameState === "paused"}
              />

              <Box sx={{ textAlign: "center" }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                >
                  Difficulty
                </Typography>
                <Typography variant="body2" fontWeight="bold">
                  {SAMPLE_PUZZLES[sudoku.currentPuzzleIndex].difficulty}
                </Typography>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                >
                  Mistakes
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  color={sudoku.mistakes > 0 ? "error.main" : "text.primary"}
                >
                  {sudoku.mistakes}
                </Typography>
              </Box>
            </Box>

            {/* Use the new GamePaused component */}
            {sudoku.gameState === "paused" && (
              <GamePaused onResume={sudoku.togglePause} />
            )}

            <SudokuBoard
              board={sudoku.board}
              initialBoard={sudoku.currentPuzzle.puzzle}
              selectedCell={sudoku.selectedCell}
              invalidCells={sudoku.invalidCells}
              onCellSelect={sudoku.handleCellSelect}
            />

            <NumberPad
              onNumberClick={sudoku.handleNumberInput}
              disabled={sudoku.gameState !== "playing"}
              selectedCell={sudoku.selectedCell}
            />

            <Controls
              onReset={sudoku.resetGame}
              onHint={sudoku.handleHint}
              onNewPuzzle={sudoku.loadNewPuzzle}
              onTogglePause={sudoku.togglePause}
              isPaused={sudoku.gameState === "paused"}
              hintsUsed={sudoku.hintsUsed}
              gameState={sudoku.gameState}
            />
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;