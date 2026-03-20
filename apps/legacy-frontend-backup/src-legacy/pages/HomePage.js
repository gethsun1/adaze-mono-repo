import React from 'react';
import Hero from '../components/Hero';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';

function HomePage() {
  return (
    <Box>
      <Hero />
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#003366' }}>
          Why Choose Adaze?
        </Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {[
            { title: 'Quality Assured', desc: 'Every bale is inspected for quality and authenticity.' },
            { title: 'Affordable Prices', desc: 'Get the best value for your money with our competitive pricing.' },
            { title: 'Global Reach', desc: 'Connecting buyers and sellers across the thriving Mitumba markets.' }
          ].map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', border: '1px solid #ed018d' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom color="secondary" sx={{ fontWeight: 'bold' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default HomePage;
