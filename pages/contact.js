import Head from 'next/head';
import { Box, Container, Typography, Paper, TextField, Button, Grid } from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact Us - SoftNexa</title>
      </Head>
      <Header />
      <Box component="main" sx={{ bgcolor: 'background.default', py: 8 }}>
        <Container maxWidth="sm">
          <Paper elevation={3} sx={{ p: { xs: 3, md: 5 }, borderRadius: 2 }}>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 4 }}>
              Get in Touch
            </Typography>
            <Typography variant="body1" color="text.secondary" align="center" paragraph>
              We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.
            </Typography>
            <Box component="form" noValidate sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField name="firstName" required fullWidth id="firstName" label="First Name" autoFocus />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField required fullWidth id="lastName" label="Last Name" name="lastName" />
                </Grid>
                <Grid item xs={12}>
                  <TextField required fullWidth id="email" label="Email Address" name="email" />
                </Grid>
                <Grid item xs={12}>
                  <TextField required fullWidth name="message" label="Message" id="message" multiline rows={4} />
                </Grid>
              </Grid>
              <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2, py: 1.5 }}>Send Message</Button>
            </Box>
          </Paper>
        </Container>
      </Box>
      <Footer />
    </>
  );
}