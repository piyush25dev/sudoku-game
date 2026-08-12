import React from 'react';
import { Box, Chip } from '@mui/material';
import TimerIcon from '@mui/icons-material/Timer';

const Timer = ({ elapsed, isPaused }) => {
  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Chip
        icon={<TimerIcon />}
        label={timeString}
        color={isPaused ? 'default' : 'primary'}
        variant="outlined"
        sx={{ 
          fontSize: '1.1rem', 
          fontWeight: 'bold',
          px: 2,
          py: 2.5,
          '& .MuiChip-label': {
            px: 1,
          },
          borderWidth: 2,
        }}
      />
      {isPaused && (
        <Chip 
          label="PAUSED" 
          color="warning" 
          size="small" 
          sx={{ fontWeight: 'bold' }} 
        />
      )}
    </Box>
  );
};

export default React.memo(Timer);