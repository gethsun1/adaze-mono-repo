import { Box, Button, Typography, keyframes } from '@mui/material';
import { ReactTyped } from 'react-typed'; 

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const floating = keyframes`
  0% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(30px, -50px) rotate(5deg); }
  66% { transform: translate(-20px, 20px) rotate(-5deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.2; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.1); }
`;

function Hero() {
  return (
    <Box
      style={{ position: 'relative' }}
      sx={{
        height: '90vh',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 4,
        pt: 10,
        position: 'relative', 
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #001f3f 0%, #003366 40%, #ed018d 100%)',
      }}
    >
      {/* Dynamic SVG Background */}
      <Box
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        sx={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        {/* Abstract Floating Blobs */}
        <Box
          sx={{
            position: 'absolute',
            top: '-10%',
            left: '-10%',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(237, 1, 141, 0.2) 0%, rgba(237, 1, 141, 0) 70%)',
            filter: 'blur(80px)',
            animation: `${floating} 20s infinite ease-in-out`,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '10%',
            right: '-5%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(237, 1, 141, 0.15) 0%, rgba(237, 1, 141, 0) 70%)',
            filter: 'blur(60px)',
            animation: `${floating} 25s infinite ease-in-out reverse`,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '40%',
            left: '20%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(248, 187, 208, 0.1) 0%, rgba(248, 187, 208, 0) 70%)',
            filter: 'blur(40px)',
            animation: `${pulse} 15s infinite ease-in-out`,
          }}
        />

        {/* Subtle Mesh Pattern Overlay */}
        <Box
          sx={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            opacity: 0.05,
            backgroundImage: `radial-gradient(#ffffff 0.5px, transparent 0.5px)`,
            backgroundSize: '30px 30px',
          }}
        />
      </Box>

      <Box 
        sx={{ 
          position: 'relative', 
          zIndex: 2, 
          maxWidth: '1000px', 
          width: '100%',
          opacity: 1, // Ensure visibility
          animation: `${fadeIn} 1s ease-out forwards`,
        }}
      >
        <Box
          sx={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(25px) !important',
            WebkitBackdropFilter: 'blur(25px) !important',
            borderRadius: '32px',
            p: { xs: 4, md: 8 },
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.4)',
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              mb: 3,
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
              color: '#fff9ad',
              textShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
              letterSpacing: '-0.02em',
            }}
          >
            <ReactTyped
              strings={['Welcome To Adaze The MarketPlace']}
              typeSpeed={50}
              backSpeed={30}
              backDelay={3000}
              loop
            />
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 5,
              fontSize: { xs: '1.1rem', sm: '1.3rem' },
              fontWeight: 400,
              lineHeight: 1.6,
              maxWidth: '800px',
              mx: 'auto',
              color: 'rgba(255, 255, 255, 0.9)',
            }}
          >
            Your ultimate platform for buying and selling high-quality, affordable second-hand clothes. Explore thriving markets or effortlessly sell your bales of Mitumba with ease.
          </Typography>
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' }, 
              gap: 3, 
              justifyContent: 'center' 
            }}
          >
            <Box sx={{ flex: 1, maxWidth: { sm: '250px' } }}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                style={{ borderRadius: '12px' }}
                sx={{
                  fontWeight: 700,
                  px: 5,
                  py: 2,
                  borderRadius: '12px',
                  width: '100%',
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  boxShadow: '0 10px 20px -5px rgba(237, 1, 141, 0.5)',
                  background: 'linear-gradient(45deg, #ed018d 30%, #f50075 90%)',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 15px 25px -5px rgba(237, 1, 141, 0.6)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Explore Markets
              </Button>
            </Box>
            <Box sx={{ flex: 1, maxWidth: { sm: '250px' } }}>
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                style={{ borderRadius: '12px', border: '2px solid rgba(255, 255, 255, 0.5)' }}
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  borderWidth: '2px',
                  fontWeight: 700,
                  px: 5,
                  py: 2,
                  borderRadius: '12px',
                  width: '100%',
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: '#ffffff',
                    borderWidth: '2px',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Sell Your Bale
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* SVG Wave Separator */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          lineHeight: 0,
          zIndex: 3,
        }}
      >
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ width: '100%', height: '60px', fill: '#fef9ac' }}
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.43,147.3,126,211.41,104.06,252.17,90,285.58,70.78,321.39,56.44Z"></path>
        </svg>
      </Box>
    </Box>
  );
}

export default Hero;
