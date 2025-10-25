import { Box, Container, Grid, Link, Stack, Typography } from '@mui/material';
import { LinkedIn, Facebook, GitHub } from '@mui/icons-material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', py: 6 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between" alignItems="flex-start" sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          {/* Logo and Short Description */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
              SoftNexBd
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Empowering your business with modern SaaS solutions.
            </Typography>
          </Grid>

          {/* Navigation Links */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', mb: 2 }}>
              Quick Links
            </Typography>
            <Stack direction="column" spacing={1}>
              <Link href="/about" color="inherit" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>About Us</Link>
              <Link href="/terms" color="inherit" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Terms of Service</Link>
              <Link href="/privacy" color="inherit" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Privacy Policy</Link>
              <Link href="/contact" color="inherit" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Contact Us</Link>
            </Stack>
          </Grid>

          {/* Social Icons */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', mb: 2 }}>
              Connect With Us
            </Typography>
            <Stack direction="row" spacing={2} sx={{ justifyContent: { xs: 'center', md: 'flex-start' } }}>
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" color="inherit"><LinkedIn fontSize="large" /></Link>
              <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" color="inherit"><Facebook fontSize="large" /></Link>
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer" color="inherit"><GitHub fontSize="large" /></Link>
            </Stack>
          </Grid>
        </Grid>
        <Typography variant="body2" align="center" sx={{ mt: 4 }}>
          {'Copyright © '}
          <Link color="inherit" href="https://softnexa.com/">
            SoftNexa
          </Link>{' '}
          {new Date().getFullYear()}
          {'.'}
        </Typography>
      </Container>
    </Box>
  );
}