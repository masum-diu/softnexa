import { AppBar, Toolbar, Typography, Box, Button, Container, Link as MuiLink } from '@mui/material';
import NextLink from 'next/link';

export default function Header() {
  const menuItems = [
    { title: 'Home', path: '/' },
    { title: 'Products', path: '/products' },
    { title: 'Pricing', path: '/pricing' },
    { title: 'About', path: '/about' },
    { title: 'Contact', path: '/contact' },
  ];

  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ bgcolor: 'background.paper', borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}>
      <Container maxWidth="lg">
      <Toolbar disableGutters>
        <Typography variant="h6" color="inherit" noWrap sx={{ flexGrow: 1, fontWeight: 'bold' }} component={NextLink} href="/" style={{ textDecoration: 'none' }}>
           SoftNexBd
        </Typography>
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          {menuItems.map((item) => (
            <MuiLink component={NextLink} href={item.path} key={item.title} variant="button" color="text.primary" sx={{ my: 1, mx: 1.5, textDecoration: 'none', fontWeight: 500 }}>
              {item.title}
            </MuiLink>
          ))}
        </Box>
        <Button href="#" variant="contained" sx={{ my: 1, mx: 1.5, borderRadius: '20px' }}>
          Start Free Trial
        </Button>
      </Toolbar>
      </Container>
    </AppBar>
  );
}