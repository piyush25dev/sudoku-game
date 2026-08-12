import { Box, Typography } from "@mui/material";

export default function Header() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', py: 4, flexDirection: 'column', gap: 2 }}>
      <Typography variant="h3">Sudoku Game</Typography>
      
    </Box>
  )
}
