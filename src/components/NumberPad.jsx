import React from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';

const NumberPad = ({ onNumberClick, disabled, selectedCell }) => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  
  return (
    <Box sx={{ mt: { xs: 1.5, sm: 2, md: 3 } }}>
      <Typography 
        variant="subtitle2" 
        sx={{ 
          textAlign: 'center', 
          mb: { xs: 0.5, sm: 1 }, 
          color: 'text.secondary',
          fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem' }
        }}
      >
        Number Pad
      </Typography>
      <Paper 
        elevation={3} 
        sx={{ 
          p: { xs: 1, sm: 1.5, md: 2 }, 
          maxWidth: { xs: '100%', sm: 400, md: 450 }, 
          mx: 'auto',
          borderRadius: { xs: 2, sm: 2.5, md: 3 }
        }}
      >
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { 
            xs: 'repeat(5, 1fr)',
            sm: 'repeat(5, 1fr)',
            md: 'repeat(5, 1fr)'
          }, 
          gap: { xs: 0.5, sm: 0.75, md: 1 },
        }}>
          {numbers.map(num => (
            <Button
              key={num}
              variant="contained"
              onClick={() => onNumberClick(num)}
              disabled={disabled || !selectedCell}
              sx={{
                minWidth: 'auto',
                height: { xs: 40, sm: 44, md: 48 },
                fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' },
                fontWeight: 'bold',
                backgroundColor: 'primary.main',
                borderRadius: { xs: 1.5, sm: 2, md: 2.5 },
                '&:hover:not(:disabled)': {
                  backgroundColor: 'primary.dark',
                  transform: { xs: 'none', sm: 'translateY(-2px)' },
                  boxShadow: { xs: 1, sm: 3 },
                },
                '&:disabled': {
                  backgroundColor: 'grey.200',
                  color: 'grey.400',
                },
                '&:active:not(:disabled)': {
                  transform: 'scale(0.95)',
                },
                transition: 'all 0.2s ease',
                padding: { xs: 0, sm: 1 },
              }}
            >
              {num}
            </Button>
          ))}
          <Button
            variant="outlined"
            color="error"
            onClick={() => onNumberClick(0)}
            disabled={disabled || !selectedCell}
            sx={{
              gridColumn: 'span 2',
              minWidth: 'auto',
              height: { xs: 40, sm: 44, md: 48 },
              fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' },
              fontWeight: 'bold',
              borderRadius: { xs: 1.5, sm: 2, md: 2.5 },
              borderWidth: { xs: 1.5, sm: 2 },
              '&:hover:not(:disabled)': {
                backgroundColor: 'error.main',
                color: 'white',
                transform: { xs: 'none', sm: 'translateY(-2px)' },
                boxShadow: { xs: 1, sm: 3 },
                borderColor: 'error.main',
              },
              '&:active:not(:disabled)': {
                transform: 'scale(0.95)',
              },
              transition: 'all 0.2s ease',
              padding: { xs: 0, sm: 1 },
            }}
          >
            Clear
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default React.memo(NumberPad);