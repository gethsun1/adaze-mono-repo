"use client";

import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, Chip, Button } from '@mui/material';

function ProductCard({ product }) {
  return (
    <Card 
      style={{ borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
      sx={{ 
      maxWidth: 345, 
      borderRadius: '16px', 
      boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        transform: 'translateY(-10px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
      },
      overflow: 'hidden',
      border: '1px solid rgba(0, 51, 102, 0.05)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="220"
          image={product.images || 'https://via.placeholder.com/345x220?text=No+Image'}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        <Chip 
          label={product.category} 
          size="small" 
          sx={{ 
            position: 'absolute',
            top: 16,
            right: 16,
            bgcolor: 'rgba(237, 1, 141, 0.9)', 
            color: 'white', 
            fontWeight: 700,
            backdropFilter: 'blur(4px)',
            textTransform: 'uppercase',
            fontSize: '0.65rem',
            letterSpacing: '0.05em'
          }} 
        />
      </Box>
      <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 800, color: '#003366', lineHeight: 1.2 }}>
            {product.name}
          </Typography>
          <Typography variant="h6" color="secondary" sx={{ fontWeight: 800, ml: 1 }}>
            KES {product.price}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ 
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          mb: 2,
          lineHeight: 1.6
        }}>
          {product.description}
        </Typography>
        <Box sx={{ mt: 'auto', pt: 2, borderTop: '1px solid rgba(0, 0, 0, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            By <span style={{ color: '#003366', fontWeight: 700 }}>{product.seller_name || 'Generic Seller'}</span>
          </Typography>
          <Button 
            variant="text" 
            size="small" 
            sx={{ 
              color: '#ed018d', 
              fontWeight: 700, 
              textTransform: 'none',
              '&:hover': { background: 'rgba(237, 1, 141, 0.05)' }
            }}
          >
            View Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
