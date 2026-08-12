import React from 'react';
import { Box, Paper } from '@mui/material';
import SudokuCell from './SudokuCell';

const SudokuBoard = ({ 
  board, 
  initialBoard, 
  selectedCell, 
  invalidCells, 
  onCellSelect 
}) => {
  const isSameValue = (row, col) => {
    if (!selectedCell) return false;
    const [selRow, selCol] = selectedCell;
    const selValue = board[selRow][selCol];
    return selValue !== 0 && board[row][col] === selValue;
  };

  const isSameRowCol = (row, col) => {
    if (!selectedCell) return false;
    const [selRow, selCol] = selectedCell;
    return (row === selRow || col === selCol);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
      <Paper 
        elevation={8} 
        sx={{ 
          border: '3px solid #333',
          display: 'inline-block',
          backgroundColor: 'white',
          borderRadius: 1,
          overflow: 'hidden',
        }}
      >
        {board.map((row, r) => (
          <Box key={r} sx={{ display: 'flex' }}>
            {row.map((cell, c) => (
              <SudokuCell
                key={`${r}-${c}`}
                value={cell}
                row={r}
                col={c}
                isGiven={initialBoard[r][c] !== 0}
                isSelected={selectedCell && selectedCell[0] === r && selectedCell[1] === c}
                isInvalid={invalidCells.has(`${r}-${c}`)}
                isSameValue={isSameValue(r, c)}
                isSameRowCol={isSameRowCol(r, c)}
                onSelect={onCellSelect}
              />
            ))}
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default React.memo(SudokuBoard);