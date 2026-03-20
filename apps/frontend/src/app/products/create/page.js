'use client';

import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Alert, MenuItem } from '@mui/material';
import { useRouter } from 'next/navigation';
import { createProduct } from '@/services/api';

export default function ProductCreatePage() {
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'bale_clothes',
    stock_quantity: 1
  });
  const [image, setImage] = useState(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(productData).forEach(key => formData.append(key, productData[key]));
    if (image) formData.append('image', image);

    try {
      await createProduct(formData);
      setSuccess(true);
      setTimeout(() => router.push('/products'), 2000);
    } catch (err) {
      setError('Failed to list product. Ensure you are logged in as a seller.');
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, borderRadius: '16px' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#003366' }}>
          List a New Product
        </Typography>
        {success && <Alert severity="success" sx={{ mb: 2 }}>Product listed successfully!</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField fullWidth label="Product Name" name="name" value={productData.name} onChange={handleChange} required />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Description" name="description" multiline rows={4} value={productData.description} onChange={handleChange} required />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth label="Price (Ksh)" name="price" type="number" value={productData.price} onChange={handleChange} required />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth select label="Category" name="category" value={productData.category} onChange={handleChange}>
                <MenuItem value="bale_clothes">Bale Clothes</MenuItem>
                <MenuItem value="footwear">Footwear</MenuItem>
                <MenuItem value="accessories">Accessories</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <Button variant="outlined" component="label" fullWidth sx={{ py: 2 }}>
                Upload Product Image
                <input type="file" hidden accept="image/*" onChange={handleImageChange} />
              </Button>
              {image && <Typography variant="caption" display="block" sx={{ mt: 1 }}>{image.name}</Typography>}
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained" color="secondary" size="large" fullWidth sx={{ fontWeight: 'bold' }}>
                List Product
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
}

// Helper Grid import since I missed it
import { Grid } from '@mui/material';
