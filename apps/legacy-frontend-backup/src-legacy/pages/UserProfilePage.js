import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, Paper, Avatar, Divider } from '@mui/material';
import { fetchUsers } from '../services/api';

function UserProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers()
      .then((res) => {
        // Just take the first user for demonstration
        if (res.data.length > 0) {
          setUser(res.data[0]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching users:', err);
        setLoading(false);
      });
  }, []);

  return (
    <Container sx={{ py: 8 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Avatar sx={{ width: 80, height: 80, bgcolor: '#ed018d', mr: 3, fontSize: '2rem' }}>
          {user ? user.username[0].toUpperCase() : 'U'}
        </Avatar>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#003366' }}>
            {user ? user.username : 'Guest User'}
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            {user ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Visitor'}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        Activity Overview
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4, textAlign: 'center', border: '1px solid rgba(237, 1, 141, 0.2)', borderRadius: '12px' }}>
            <Typography variant="h6" color="secondary">Total Purchases</Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>0</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4, textAlign: 'center', border: '1px solid rgba(237, 1, 141, 0.2)', borderRadius: '12px' }}>
            <Typography variant="h6" color="secondary">Active Bids</Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>0</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4, textAlign: 'center', border: '1px solid rgba(237, 1, 141, 0.2)', borderRadius: '12px' }}>
            <Typography variant="h6" color="secondary">Total Sales</Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>Ksh 0</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default UserProfilePage;
