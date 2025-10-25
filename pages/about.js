import Head from 'next/head';
import { Box, Container, Typography, Paper } from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <Head>
        <title>About Us - SoftNexa</title>
      </Head>
      <Header />
      <Box component="main" sx={{ bgcolor: 'background.default', py: 8 }}>
        <Container maxWidth="md">
          <Paper elevation={3} sx={{ p: { xs: 3, md: 6 }, borderRadius: 2 }}>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 4 }}>
              About SoftNexa
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph>
              SoftNexa was founded with a mission to empower businesses by providing modern, intuitive, and powerful SaaS solutions. We believe that technology should simplify workflows, not complicate them.
            </Typography>
            <Typography variant="body1" paragraph>
              Our journey began in 2023 when a group of passionate developers and business experts came together to address the common challenges faced by training centers and small to medium-sized enterprises. We noticed a gap in the market for affordable, all-in-one platforms that could handle everything from student management to HR and payroll.
            </Typography>
            <Typography variant="body1" paragraph>
              Today, SoftNexa is proud to serve hundreds of clients worldwide, helping them to automate their processes, reduce administrative overhead, and focus on what they do best: growing their business. Our team is dedicated to continuous innovation and providing exceptional customer support.
            </Typography>
          </Paper>
        </Container>
      </Box>
      <Footer />
    </>
  );
}