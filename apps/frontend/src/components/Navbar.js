"use client";

import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, useMediaQuery, Drawer, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { Menu } from '@mui/icons-material';
import Link from 'next/link';
import Image from 'next/image';

function Navbar() {
  const [mounted, setMounted] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  if (!mounted) {
    return null;
  }

  // Menu Items
  const menuItems = [
    { text: 'Home', link: '/' },
    { text: 'Markets', link: '/products' },
    { text: 'Dashboard', link: '/profile' },
  ];

  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      sx={{ 
        backgroundColor: 'rgba(0, 51, 102, 0.8) !important', 
        backdropFilter: 'blur(10px) !important',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(237, 1, 141, 0.2)',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        top: 0
      }}
    >
      <Toolbar>
        {/* Logo and Title */}
        <Box component={Link} href="/" sx={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', mr: 2 }}>
          <Image
            src="/images/logo.png" 
            alt="Logo"
            width={40}
            height={40}
            style={{
              marginRight: '8px',
              border: '3px solid #ed018d', 
              borderRadius: '8px', 
              padding: '4px', 
            }}
          />
          <Typography
            variant="h6"
            component="div"
            sx={{
              display: { xs: 'none', sm: 'block' },
              mr: 2,
            }}
          >
            Adaze Marketplace
          </Typography>
        </Box>

        {/* Desktop Menu */}
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
          {menuItems.map((item, index) => (
            <Button key={index} color="inherit" component={Link} href={item.link} sx={{ mx: 1 }}>
              {item.text}
            </Button>
          ))}
        </Box>

        {/* Mobile Toggle */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, ml: 'auto' }}>
          <IconButton
            edge="start"
            color="inherit"
            onClick={toggleDrawer(true)}
          >
            <Menu />
          </IconButton>
        </Box>

        <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
          <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={toggleDrawer(false)}
          >
            <List>
              {menuItems.map((item, index) => (
                <ListItem key={index} disablePadding>
                  <ListItemButton component={Link} href={item.link}>
                    <ListItemText primary={item.text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>

        <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
          <Button
            color="inherit"
            component={Link}
            href="/login"
            sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 'bold', textTransform: 'none' }}
          >
            Login
          </Button>
          <Button
            color="secondary"
            variant="contained"
            component={Link}
            href="/register"
            sx={{
              backgroundColor: '#ed018d !important',
              color: '#ffffff !important',
              '&:hover': { backgroundColor: '#c00172 !important' },
              fontWeight: 'bold',
              borderRadius: '25px',
              px: 3,
              textTransform: 'none'
            }}
          >
            Register
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
