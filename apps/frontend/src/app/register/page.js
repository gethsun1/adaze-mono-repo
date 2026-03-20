'use client';

import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Alert, MenuItem } from '@mui/material';
import { useRouter } from 'next/navigation';
import { registerUser } from '@/services/api';

export default function RegisterPage() {
  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'buyer',
    phone_number: ''
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(userData);
      setSuccess(true);
      setTimeout(() => router.push('/login'), 2000);
    } catch (err) {
      setError('Registration failed. Username or email might be taken.');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#003366' }}>
          Create Account
        </Typography>
        {success && <Alert severity="success" sx={{ mb: 2 }}>Registration successful! Redirecting to login...</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            name="username"
            margin="normal"
            value={userData.username}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            margin="normal"
            value={userData.email}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            value={userData.password}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            select
            label="Role"
            name="role"
            margin="normal"
            value={userData.role}
            onChange={handleChange}
          >
            <MenuItem value="buyer">Buyer</MenuItem>
            <MenuItem value="seller">Seller</MenuItem>
            <MenuItem value="transporter">Transporter</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Phone Number"
            name="phone_number"
            margin="normal"
            value={userData.phone_number}
            onChange={handleChange}
          />
          <Button
            fullWidth
            type="submit"
            variant="contained"
            color="secondary"
            size="large"
            sx={{ mt: 3, fontWeight: 'bold' }}
          >
            Register
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
