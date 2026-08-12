import React, { useState } from 'react';
import { 
  Box, 
  Paper, 
  Typography, 
  Button,
  Grid,
  Divider,
  Chip,
  Fade,
  Zoom,
  Slide,
  Avatar
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarsIcon from '@mui/icons-material/Stars';
import TimerIcon from '@mui/icons-material/Timer';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import ErrorIcon from '@mui/icons-material/Error';
import ReplayIcon from '@mui/icons-material/Replay';
import CelebrationIcon from '@mui/icons-material/Celebration';

const GameComplete = ({ elapsed, hintsUsed, mistakes, onNewGame, difficulty }) => {
  const [show] = useState(true);

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  
  const getRating = () => {
    if (hintsUsed === 0 && mistakes === 0) return { 
      text: 'Perfect!', 
      emoji: '🌟', 
      color: '#FFD700',
      message: 'Flawless victory! You\'re a Sudoku master!',
      stars: 5
    };
    if (hintsUsed <= 1 && mistakes <= 1) return { 
      text: 'Excellent!', 
      emoji: '👏', 
      color: '#4CAF50',
      message: 'Great job! Almost perfect!',
      stars: 4
    };
    if (hintsUsed <= 2 && mistakes <= 3) return { 
      text: 'Good Job!', 
      emoji: '👍', 
      color: '#2196F3',
      message: 'Well done! Keep practicing!',
      stars: 3
    };
    return { 
      text: 'Completed!', 
      emoji: '✅', 
      color: '#FF9800',
      message: 'You solved it! Try for fewer hints next time!',
      stars: 2
    };
  };

  const rating = getRating();
  
  const getDifficultyColor = (diff) => {
    switch(diff) {
      case 'Easy': return '#4CAF50';
      case 'Medium': return '#FF9800';
      case 'Hard': return '#f44336';
      default: return '#2196F3';
    }
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      minHeight: '80vh',
      px: 2,
    }}>
      <Fade in={show} timeout={1000}>
        <Paper 
          elevation={24} 
          sx={{ 
            p: { xs: 3, md: 6 },
            textAlign: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 4,
            maxWidth: 500,
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative background elements */}
          <Box sx={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }} />
          <Box sx={{
            position: 'absolute',
            bottom: -80,
            left: -80,
            width: 250,
            height: 250,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }} />
          <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
          }} />

          {/* Trophy Icon */}
          <Zoom in={show} timeout={800}>
            <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
              <EmojiEventsIcon sx={{ 
                fontSize: 100, 
                color: '#FFD700',
                filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5))',
                animation: 'bounce 2s infinite',
                '@keyframes bounce': {
                  '0%, 100%': {
                    transform: 'translateY(0)',
                  },
                  '50%': {
                    transform: 'translateY(-10px)',
                  },
                },
              }} />
            </Box>
          </Zoom>

          {/* Congratulations Text */}
          <Slide direction="down" in={show} timeout={1000}>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 1,
                textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
              }}
            >
              Congratulations!
            </Typography>
          </Slide>

          {/* Rating Chip */}
          <Fade in={show} timeout={1200}>
            <Box>
              <Chip
                icon={<StarsIcon sx={{ color: `${rating.color} !important` }} />}
                label={`${rating.emoji} ${rating.text}`}
                sx={{ 
                  mb: 1,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  py: 3,
                  px: 2,
                  backdropFilter: 'blur(10px)',
                  border: `2px solid ${rating.color}`,
                }}
              />
            </Box>
          </Fade>

          {/* Stars Rating */}
          <Box sx={{ mb: 2 }}>
            {[...Array(5)].map((_, i) => (
              <StarsIcon 
                key={i}
                sx={{ 
                  fontSize: 30, 
                  color: i < rating.stars ? '#FFD700' : 'rgba(255,255,255,0.3)',
                  filter: i < rating.stars ? 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.5))' : 'none',
                  mx: 0.5,
                }} 
              />
            ))}
          </Box>

          {/* Message */}
          <Typography 
            variant="body1" 
            sx={{ 
              mb: 3, 
              opacity: 0.9,
              fontStyle: 'italic',
            }}
          >
            {rating.message}
          </Typography>

          <Divider sx={{ 
            my: 3, 
            borderColor: 'rgba(255,255,255,0.2)',
            '&::before, &::after': {
              borderColor: 'rgba(255,255,255,0.2)',
            }
          }}>
            <Chip 
              label="STATISTICS" 
              size="small" 
              sx={{ 
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
              }}
            />
          </Divider>

          {/* Statistics Grid */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{xs: 4}}>
              <Fade in={show} timeout={1400}>
                <Box sx={{ textAlign: 'center' }}>
                  <Avatar sx={{ 
                    bgcolor: 'rgba(255,255,255,0.2)', 
                    width: 50, 
                    height: 50, 
                    margin: '0 auto',
                    mb: 1,
                  }}>
                    <TimerIcon />
                  </Avatar>
                  <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                    Time
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {minutes}:{seconds.toString().padStart(2, '0')}
                  </Typography>
                </Box>
              </Fade>
            </Grid>
            <Grid size={{xs: 4}}>
              <Fade in={show} timeout={1600}>
                <Box sx={{ textAlign: 'center' }}>
                  <Avatar sx={{ 
                    bgcolor: 'rgba(255,255,255,0.2)', 
                    width: 50, 
                    height: 50, 
                    margin: '0 auto',
                    mb: 1,
                  }}>
                    <LightbulbIcon />
                  </Avatar>
                  <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                    Hints Used
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {hintsUsed}/3
                  </Typography>
                </Box>
              </Fade>
            </Grid>
            <Grid size={{xs: 4}}>
              <Fade in={show} timeout={1800}>
                <Box sx={{ textAlign: 'center' }}>
                  <Avatar sx={{ 
                    bgcolor: 'rgba(255,255,255,0.2)', 
                    width: 50, 
                    height: 50, 
                    margin: '0 auto',
                    mb: 1,
                  }}>
                    <ErrorIcon />
                  </Avatar>
                  <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                    Mistakes
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {mistakes}
                  </Typography>
                </Box>
              </Fade>
            </Grid>
          </Grid>

          {/* Difficulty Badge */}
          {difficulty && (
            <Fade in={show} timeout={2000}>
              <Chip
                label={`${difficulty} Difficulty`}
                sx={{ 
                  mb: 3,
                  backgroundColor: getDifficultyColor(difficulty),
                  color: 'white',
                  fontWeight: 'bold',
                }}
              />
            </Fade>
          )}

          {/* Action Buttons */}
          <Fade in={show} timeout={2200}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<CelebrationIcon />}
                onClick={onNewGame}
                sx={{ 
                  backgroundColor: 'white', 
                  color: '#667eea',
                  fontWeight: 'bold',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  '&:hover': {
                    backgroundColor: '#f5f5f5',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Play New Puzzle
              </Button>
              
              <Button
                variant="outlined"
                size="large"
                startIcon={<ReplayIcon />}
                onClick={onNewGame}
                sx={{ 
                  borderColor: 'white', 
                  color: 'white',
                  fontWeight: 'bold',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Same Difficulty
              </Button>
            </Box>
          </Fade>
        </Paper>
      </Fade>
    </Box>
  );
};

export default React.memo(GameComplete);