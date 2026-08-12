import React from 'react';
import { Box, Button, Tooltip, Badge } from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipNextIcon from '@mui/icons-material/SkipNext';

const Controls = ({ 
  onReset, 
  onHint, 
  onNewPuzzle, 
  onTogglePause, 
  isPaused, 
  hintsUsed,
  gameState 
}) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: 1.5, 
      flexWrap: 'wrap',
      mt: 3,
    }}>
      <Tooltip title="Reset current puzzle">
        <Button
          variant="outlined"
          color="error"
          startIcon={<RestartAltIcon />}
          onClick={onReset}
          disabled={gameState === 'paused'}
          sx={{ 
            minWidth: 110,
            fontWeight: 'bold',
            '&:hover:not(:disabled)': {
              transform: 'translateY(-2px)',
              boxShadow: 2,
            },
            transition: 'all 0.2s ease',
          }}
        >
          Reset
        </Button>
      </Tooltip>
      
      <Tooltip title={`Use hint (${3 - hintsUsed} remaining)`}>
        <span>
          <Button
            variant="outlined"
            color="warning"
            startIcon={<LightbulbIcon />}
            onClick={onHint}
            disabled={hintsUsed >= 3 || gameState !== 'playing'}
            sx={{ 
              minWidth: 110,
              fontWeight: 'bold',
              '&:hover:not(:disabled)': {
                transform: 'translateY(-2px)',
                boxShadow: 2,
              },
              transition: 'all 0.2s ease',
            }}
          >
            <Badge badgeContent={3 - hintsUsed} color="warning" sx={{ mr: 1 }}>
              Hint
            </Badge>
          </Button>
        </span>
      </Tooltip>
      
      <Tooltip title={isPaused ? 'Resume game' : 'Pause game (Esc)'}>
        <Button
          variant={isPaused ? "contained" : "outlined"}
          color={isPaused ? "success" : "secondary"}
          startIcon={isPaused ? <PlayArrowIcon /> : <PauseIcon />}
          onClick={onTogglePause}
          disabled={gameState === 'won'}
          sx={{ 
            minWidth: 110,
            fontWeight: 'bold',
            '&:hover:not(:disabled)': {
              transform: 'translateY(-2px)',
              boxShadow: 2,
            },
            transition: 'all 0.2s ease',
            ...(isPaused && {
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': {
                  boxShadow: '0 0 0 0 rgba(76, 175, 80, 0.4)',
                },
                '70%': {
                  boxShadow: '0 0 0 10px rgba(76, 175, 80, 0)',
                },
                '100%': {
                  boxShadow: '0 0 0 0 rgba(76, 175, 80, 0)',
                },
              },
            }),
          }}
        >
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
      </Tooltip>
      
      <Tooltip title="Load a new puzzle">
        <Button
          variant="contained"
          color="primary"
          startIcon={<SkipNextIcon />}
          onClick={onNewPuzzle}
          disabled={gameState === 'paused'}
          sx={{ 
            minWidth: 150,
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
            '&:hover:not(:disabled)': {
              transform: 'translateY(-2px)',
              boxShadow: 4,
            },
            '&:disabled': {
              background: 'grey.300',
            },
            transition: 'all 0.2s ease',
          }}
        >
          New Puzzle
        </Button>
      </Tooltip>
    </Box>
  );
};

export default React.memo(Controls);