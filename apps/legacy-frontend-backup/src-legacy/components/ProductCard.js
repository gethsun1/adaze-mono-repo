import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, Chip } from '@mui/material';

function ProductCard({ product }) {
  return (
    <Card sx={{ 
      maxWidth: 345, 
      borderRadius: '16px', 
      boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease-in-out',
      '&:hover': {
        transform: 'translateY(-8px)',
      },
      overflow: 'hidden',
      border: '1px solid rgba(237, 1, 141, 0.1)'
    }}>
      <CardMedia
        component="img"
        height="200"
        image={product.images || 'https://via.placeholder.com/345x200?text=No+Image'}
        alt={product.name}
      />
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Chip 
            label={product.category} 
            size="small" 
            sx={{ 
              bgcolor: '#ed018d', 
              color: 'white', 
              fontWeight: 'bold',
              textTransform: 'capitalize'
            }} 
          />
          <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
            ${product.price}
          </Typography>
        </Box>
        <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold', color: '#003366' }}>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ 
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '3em'
        }}>
          {product.description}
        </Typography>
        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #f0f0f0', display: 'flex', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Seller: <strong>{product.seller_name || 'Generic Seller'}</strong>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
