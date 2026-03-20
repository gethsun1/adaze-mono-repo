"use client";

import React from 'react';

import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';

export default function HomePage() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Box sx={{ bgcolor: '#fef9ac', minHeight: '100vh' }} />;
  }

  return (
    <Box sx={{ bgcolor: '#fef9ac', minHeight: '100vh', pt: { xs: '56px', sm: '64px' } }}>
      <Hero />
      <Container sx={{ py: 12 }}>
        <Typography 
          variant="h3" 
          align="center" 
          gutterBottom 
          sx={{ 
            fontWeight: 800, 
            color: '#003366', 
            mb: 2,
            fontSize: { xs: '2rem', md: '3rem' }
          }}
        >
          Why Choose Adaze?
        </Typography>
        <Typography 
          variant="h6" 
          align="center" 
          sx={{ 
            color: '#666666', 
            mb: 8, 
            maxWidth: '700px', 
            mx: 'auto',
            fontWeight: 400
          }}
        >
          Experience the best marketplace for quality second-hand clothes with features designed for trust and efficiency.
        </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, px: { xs: 2, md: 4 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
          {[
            { title: 'Quality Assured', desc: 'Every bale is inspected for quality and authenticity by our expert team.' },
            { title: 'Affordable Prices', desc: 'Get the best value for your money with our competitive transparent pricing.' },
            { title: 'Global Reach', desc: 'Connecting buyers and sellers across the thriving Mitumba markets worldwide.' }
          ].map((feature, index) => (
            <Box key={index} sx={{ flex: '1 1 300px', maxWidth: '380px' }}>
              <Card 
                elevation={0}
                style={{ borderRadius: '24px', border: '1px solid rgba(237, 1, 141, 0.1)' }}
                sx={{ 
                  height: '100%', 
                  background: '#ffffff',
                  borderRadius: '24px',
                  p: 2,
                  border: '1px solid rgba(237, 1, 141, 0.1)',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)'
                  }
                }}
              >
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box 
                    sx={{ 
                      width: 60, 
                      height: 60, 
                      bgcolor: 'rgba(237, 1, 141, 0.05)', 
                      borderRadius: '16px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3
                    }}
                  >
                    <Typography variant="h4" sx={{ color: '#ed018d', fontWeight: 900 }}>
                      {index + 1}
                    </Typography>
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, color: '#003366' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="textSecondary" sx={{ lineHeight: 1.7 }}>
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ py: 12 }}>
        <Typography 
          variant="h3" 
          align="center" 
          gutterBottom 
          sx={{ 
            fontWeight: 800, 
            color: '#003366', 
            mb: 8,
            fontSize: { xs: '2rem', md: '3rem' }
          }}
        >
          Featured Markets
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
          {[
            { id: 1, name: 'Premium Cotton Bales', price: '45,000', category: 'Cotton', description: 'High-quality cotton bales sourced from the best markets in the region.', seller_name: 'Mainland Exports' },
            { id: 2, name: 'Vintage Denim Lot', price: '80,000', category: 'Denim', description: 'Curated collection of vintage denim jackets and jeans, perfect for boutique shops.', seller_name: 'Urban Thrift' },
            { id: 3, name: 'Children\'s Winter Mix', price: '32,000', category: 'Mixed', description: 'Assorted children\'s winter wear, including sweaters and jackets.', seller_name: 'Kids Corner' },
          ].map((product) => (
            <Box key={product.id} sx={{ flex: '1 1 300px', maxWidth: '345px' }}>
              <ProductCard product={product} />
            </Box>
          ))}
        </Box>
      </Box>
      </Container>
    </Box>
  );
}
