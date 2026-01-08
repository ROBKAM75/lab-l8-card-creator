import React from 'react'
import { Box, Typography, Link } from '@mui/material'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
      }}
    >
      <Typography variant="body2" color="text.secondary" align="center">
        Built with{' '}
        <Link color="inherit" href="https://mui.com/">
          Material-UI
        </Link>
        {' and '}
        <Link color="inherit" href="https://bsvblockchain.org/">
          BSV SDK
        </Link>
      </Typography>
    </Box>
  )
}