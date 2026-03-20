import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h3" gutterBottom color="primary" sx={{ fontWeight: 'bold' }}>
        Your Shopping Cart
      </Typography>
      <Box sx={{ mt: 4, textAlign: 'center', py: 10 }}>
        <Typography variant="h5" color="textSecondary" gutterBottom>
          Your cart is currently empty.
        </Typography>
        <Button variant="contained" color="secondary" component={Link} to="/markets" sx={{ mt: 2 }}>
          Start Shopping
        </Button>
      </Box>
    </Container>
  );
}

export default CartPage;
