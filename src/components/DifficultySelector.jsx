import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';
import { DIFFICULTY_LEVELS } from '../data/puzzles';

const DifficultySelector = ({ currentIndex, onSelect }) => {
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return 'success';
      case 'Medium': return 'warning';
      case 'Hard': return 'error';
      default: return 'primary';
    }
  };

  return (
    <Box sx={{ textAlign: 'center', mb: 3 }}>
      <Typography 
        variant="h6" 
        sx={{ 
          mb: 1, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: 1,
          fontWeight: 'bold',
        }}
      >
        <SpeedIcon color="primary" />
        Difficulty Level
      </Typography>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: 2,
        flexWrap: 'wrap',
      }}>
        {DIFFICULTY_LEVELS.map((label, index) => (
          <Chip
            key={label}
            label={label}
            onClick={() => onSelect(index)}
            color={currentIndex === index ? getDifficultyColor(label) : 'default'}
            variant={currentIndex === index ? 'filled' : 'outlined'}
            sx={{ 
              minWidth: 100,
              height: 40,
              fontSize: '1rem',
              fontWeight: currentIndex === index ? 600 : 400,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: 2,
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default React.memo(DifficultySelector);