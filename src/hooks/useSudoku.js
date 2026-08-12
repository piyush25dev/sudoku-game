import { useState, useMemo, useCallback, useEffect } from 'react';
import { SAMPLE_PUZZLES } from '../data/puzzles';
import { cloneBoard, getHint, isBoardComplete } from '../utils/sudokuUtils';
import { getValidationErrors, isValidBoard } from '../utils/validation';
import { useTimer } from './useTimer';

export function useSudoku() {
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [board, setBoard] = useState(() => cloneBoard(SAMPLE_PUZZLES[0].puzzle));
  const [selectedCell, setSelectedCell] = useState(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [gameState, setGameState] = useState('playing'); // 'playing', 'paused', 'won'
  const timer = useTimer();

  const currentPuzzle = SAMPLE_PUZZLES[currentPuzzleIndex];
  
  const invalidCells = useMemo(() => getValidationErrors(board), [board]);
  
  const isComplete = useMemo(() => {
    return isBoardComplete(board) && invalidCells.size === 0 && isValidBoard(board);
  }, [board, invalidCells]);

  const togglePause = useCallback(() => {
    if (gameState === 'playing') {
      setGameState('paused');
      timer.pause();
    } else if (gameState === 'paused') {
      setGameState('playing');
      timer.resume();
    }
  }, [gameState, timer]);

  // Add keyboard shortcut for pause (Escape key)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        togglePause();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [togglePause]);

  const handleCellChange = useCallback((row, col, value) => {
    if (gameState !== 'playing') return;
    if (currentPuzzle.puzzle[row][col] !== 0) return; // Don't allow changing given numbers
    
    const newBoard = cloneBoard(board);
    
    if (value === 0 || value === '') {
      newBoard[row][col] = 0;
      setBoard(newBoard);
      return;
    }
    
    const num = parseInt(value);
    if (isNaN(num) || num < 1 || num > 9) return;
    
    // Check if the move is correct
    if (currentPuzzle.solution && currentPuzzle.solution[row][col] !== num) {
      setMistakes(prev => prev + 1);
    }
    
    newBoard[row][col] = num;
    setBoard(newBoard);
  }, [board, gameState, currentPuzzle]);

  const handleCellSelect = useCallback((row, col) => {
    if (gameState !== 'playing') return;
    setSelectedCell([row, col]);
  }, [gameState]);

  const handleNumberInput = useCallback((number) => {
    if (selectedCell && gameState === 'playing') {
      const [row, col] = selectedCell;
      handleCellChange(row, col, number);
    }
  }, [selectedCell, gameState, handleCellChange]);

  const handleHint = useCallback(() => {
    if (gameState !== 'playing' || hintsUsed >= 3) return;
    
    const hint = getHint(board, currentPuzzle.solution);
    if (hint) {
      const [row, col, value] = hint;
      const newBoard = cloneBoard(board);
      newBoard[row][col] = value;
      setBoard(newBoard);
      setHintsUsed(prev => prev + 1);
      setSelectedCell([row, col]);
    }
  }, [board, currentPuzzle, gameState, hintsUsed]);

  const resetGame = useCallback(() => {
    setBoard(cloneBoard(currentPuzzle.puzzle));
    setSelectedCell(null);
    setHintsUsed(0);
    setMistakes(0);
    setGameState('playing');
    timer.reset();
  }, [currentPuzzle, timer]);

  const loadNewPuzzle = useCallback(() => {
    const nextIndex = (currentPuzzleIndex + 1) % SAMPLE_PUZZLES.length;
    setCurrentPuzzleIndex(nextIndex);
    setBoard(cloneBoard(SAMPLE_PUZZLES[nextIndex].puzzle));
    setSelectedCell(null);
    setHintsUsed(0);
    setMistakes(0);
    setGameState('playing');
    timer.reset();
  }, [currentPuzzleIndex, timer]);

  const selectDifficulty = useCallback((index) => {
    if (index >= SAMPLE_PUZZLES.length) return;
    setCurrentPuzzleIndex(index);
    setBoard(cloneBoard(SAMPLE_PUZZLES[index].puzzle));
    setSelectedCell(null);
    setHintsUsed(0);
    setMistakes(0);
    setGameState('playing');
    timer.reset();
  }, [timer]);

  // Check for win condition
  if (isComplete && gameState === 'playing') {
    setGameState('won');
    timer.pause();
  }

  return {
    board,
    currentPuzzle,
    currentPuzzleIndex,
    selectedCell,
    invalidCells,
    isComplete,
    gameState,
    elapsed: timer.elapsed,
    hintsUsed,
    mistakes,
    handleCellChange,
    handleCellSelect,
    handleNumberInput,
    handleHint,
    resetGame,
    loadNewPuzzle,
    selectDifficulty,
    togglePause,
  };
}