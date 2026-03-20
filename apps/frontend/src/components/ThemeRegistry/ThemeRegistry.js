'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import NextAppDirEmotionCacheProvider from './EmotionCache';
import theme from '../../theme';

export default function ThemeRegistry({ children }) {
  return (
    <NextAppDirEmotionCacheProvider options={{ key: 'mui' }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: 'contents' }}>
          {children}
        </Box>
      </ThemeProvider>
    </NextAppDirEmotionCacheProvider>
  );
}
