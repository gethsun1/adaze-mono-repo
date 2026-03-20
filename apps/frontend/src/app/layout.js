import './globals.css';
import ThemeRegistry from '../components/ThemeRegistry/ThemeRegistry';
import Navbar from '../components/Navbar';
import { Box } from '@mui/material';

export const metadata = {
  title: 'Adaze Marketplace',
  description: 'The premier marketplace for quality bales and mitumba clothes.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Navbar />
          <Box component="main" sx={{ pt: '64px' }}>
            {children}
          </Box>
        </ThemeRegistry>
      </body>
    </html>
  );
}

