import { Box, Typography, Button } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

const GamePaused = ({ onResume }) => {
  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
        borderRadius: 4,
        backdropFilter: "blur(10px)",
        p: { xs: 2, sm: 4, md: 6 },
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontWeight: "bold",
          letterSpacing: { xs: 2, sm: 3, md: 5 },
          color: "white",
          mb: { xs: 2, sm: 3, md: 4 },
          textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
          fontSize: { xs: "2rem", sm: "3rem", md: "4rem" },
          textAlign: "center",
        }}
      >
        GAME PAUSED
      </Typography>

      <Button
        variant="contained"
        size="large"
        startIcon={<PlayArrowIcon />}
        onClick={onResume}
        sx={{
          backgroundColor: "#4caf50",
          color: "white",
          fontWeight: "bold",
          px: { xs: 3, sm: 4, md: 6 },
          py: { xs: 1.5, sm: 2, md: 2.5 },
          fontSize: { xs: "1rem", sm: "1.1rem", md: "1.2rem" },
          "&:hover": {
            backgroundColor: "#45a049",
            transform: "scale(1.05)",
            boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
          },
          transition: "all 0.3s ease",
          borderRadius: 50,
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          minWidth: { xs: "180px", sm: "200px", md: "240px" },
        }}
      >
        Resume Game
      </Button>

      <Typography
        variant="body1"
        sx={{
          color: "rgba(255, 255, 255, 0.7)",
          mt: { xs: 1.5, sm: 2, md: 3 },
          fontStyle: "italic",
          textAlign: "center",
          fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
          px: { xs: 2, sm: 0 },
        }}
      >
        Press Escape or click Resume to continue
      </Typography>
    </Box>
  );
};

export default GamePaused;