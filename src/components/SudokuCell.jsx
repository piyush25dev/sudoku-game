import React from 'react';
import { Box, Typography } from '@mui/material';

const SudokuCell = ({ 
  value, 
  row, 
  col, 
  isGiven, 
  isSelected, 
  isInvalid, 
  isSameValue, 
  isSameRowCol, 
  onSelect 
}) => {
  let backgroundColor = 'white';
  let textColor = '#1976d2';
  let fontWeight = 400;
  
  if (isSelected) {
    backgroundColor = '#bbdefb';
  } else if (isSameValue) {
    backgroundColor = '#b3e5fc';
  } else if (isSameRowCol) {
    backgroundColor = '#e3f2fd';
  } else if (isGiven) {
    backgroundColor = '#f5f5f5';
  }
  
  if (isInvalid) {
    backgroundColor = '#ffebee';
    textColor = '#d32f2f';
  }
  
  if (isGiven) {
    textColor = '#333';
    fontWeight = 700;
  }

  return (
    <Box
      onClick={() => onSelect(row, col)}
      sx={{
        width: { xs: 35, sm: 45, md: 55 },
        height: { xs: 35, sm: 45, md: 55 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid',
        borderColor: 'grey.300',
        borderRight: col % 3 === 2 && col !== 8 ? '2px solid #333' : '1px solid',
        borderRightColor: col % 3 === 2 && col !== 8 ? '#333' : 'grey.300',
        borderBottom: row % 3 === 2 && row !== 8 ? '2px solid #333' : '1px solid',
        borderBottomColor: row % 3 === 2 && row !== 8 ? '#333' : 'grey.300',
        backgroundColor: backgroundColor,
        cursor: isGiven ? 'default' : 'pointer',
        transition: 'all 0.2s ease',
        '&:hover': {
          backgroundColor: isGiven ? backgroundColor : '#e3f2fd',
        },
      }}
    >
      {value !== 0 && (
        <Typography
          sx={{
            fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.3rem' },
            fontWeight: fontWeight,
            color: textColor,
            userSelect: 'none',
          }}
        >
          {value}
        </Typography>
      )}
    </Box>
  );
};

export default React.memo(SudokuCell);