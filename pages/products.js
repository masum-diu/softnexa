import Head from 'next/head';
import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { Dashboard as DashboardIcon, Group as GroupIcon, School as SchoolIcon } from '@mui/icons-material';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Products() {
  return (
    <>
      <Head>
        <title>Products - SoftNexa</title>
      </Head>
      <Header />
      <Box component="main" sx={{ bgcolor: 'background.default', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 6 }}>
            Our Solutions
          </Typography>
          <Grid container spacing={4}>
            {[
              { icon: <DashboardIcon fontSize="large" color="primary" />, title: 'Training Center SaaS', description: 'A complete solution to manage your training center, from student enrollment to payment processing.' },
              { icon: <GroupIcon fontSize="large" color="primary" />, title: 'HR Management SaaS', description: 'Automate your HR processes, including payroll, attendance, and employee performance tracking.' },
              { icon: <SchoolIcon fontSize="large" color="primary" />, title: 'Learning Management System', description: 'A powerful platform to create, deliver, and track online courses and training programs.' },
            ].map((product) => (
              <Grid item xs={12} md={4} key={product.title}>
                <Card sx={{
                  height: '100%',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 6,
                  }
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Box sx={{ mb: 2 }}>{product.icon}</Box>
                    <Typography variant="h5" component="h3" gutterBottom>{product.title}</Typography>
                    <Typography color="text.secondary">{product.description}</Typography>
                    <Button sx={{ mt: 3 }} variant="outlined">Learn More</Button>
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