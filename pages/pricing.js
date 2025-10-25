import Head from 'next/head';
import { Box, Container, Typography, Grid, Card, CardContent, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Star as StarIcon, CheckCircle as CheckCircleIcon } from '@mui/icons-material';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Pricing() {
  return (
    <>
      <Head>
        <title>Pricing - SoftNexa</title>
      </Head>
      <Header />
      <Box component="main" sx={{ bgcolor: 'background.default', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
            Pricing Plans
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', mb: 6 }}>
            Choose the plan that's right for your business.
          </Typography>
          <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
            {[
              { name: 'Starter', price: '$29', features: ['Feature 1', 'Feature 2'], popular: false },
              { name: 'Pro', price: '$79', features: ['Feature 1', 'Feature 2', 'Feature 3'], popular: true },
              { name: 'Enterprise', price: 'Contact Us', features: ['All Features', 'Dedicated Support'], popular: false }
            ].map((plan) => (
              <Grid item xs={12} sm={6} md={4} key={plan.name}>
                <Card sx={{
                  transform: plan.popular ? 'scale(1.05)' : 'none',
                  border: plan.popular ? (theme) => `2px solid ${theme.palette.primary.main}` : 'none',
                  position: 'relative',
                  transition: '0.3s',
                  '&:hover': {
                    transform: { md: plan.popular ? 'scale(1.1)' : 'scale(1.05)' },
                    boxShadow: 8,
                  }
                }}>
                  {plan.popular && (
                    <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
                      <StarIcon color="warning" />
                    </Box>
                  )}
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="h5" component="h3" sx={{ fontWeight: 'bold' }}>{plan.name}</Typography>
                    <Typography variant="h4" sx={{ my: 2, fontWeight: 700 }}>{plan.price}</Typography>
                    <List sx={{ textAlign: 'left', my: 2 }}>
                      {plan.features.map(feature => (
                        <ListItem key={feature} disableGutters>
                          <ListItemIcon sx={{ minWidth: 32 }}><CheckCircleIcon color="success" fontSize="small" /></ListItemIcon>
                          <ListItemText primary={feature} />
                        </ListItem>
                      ))}
                    </List>
                    <Button variant={plan.popular ? "contained" : "outlined"} size="large" sx={{ borderRadius: '50px', width: '80%', mt: 2 }}>
                      Start Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </>
  );
}