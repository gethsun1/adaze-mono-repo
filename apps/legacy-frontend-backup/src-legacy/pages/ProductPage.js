import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid } from '@mui/material';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h3" gutterBottom color="primary" sx={{ fontWeight: 'bold' }}>
        Explore Markets
      </Typography>
      {loading ? (
        <Typography variant="h6">Loading markets...</Typography>
      ) : products.length > 0 ? (
        <Grid container spacing={4}>
          {products.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ mt: 4, height: '300px', backgroundColor: '#fef9ac', border: 'dashed 2px #ed018d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="h5" color="secondary">No Marketplace Listings Found</Typography>
        </Box>
      )}
    </Container>
  );
}

export default ProductPage;
