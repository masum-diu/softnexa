import Head from 'next/head'
import {
  Box, Button, Card, CardContent, Container, Grid, Link,
  Typography, Paper, Stack, Avatar, Rating, List, ListItem, ListItemIcon, ListItemText
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Group as GroupIcon,
  School as SchoolIcon,
  Cloud as CloudIcon,
  Payment as PaymentIcon,
  Apartment as ApartmentIcon,
  Analytics as AnalyticsIcon,
  Star as StarIcon,
  PlayCircleOutline as PlayCircleOutlineIcon,
  CheckCircle as CheckCircleIcon,
  FormatQuote as FormatQuoteIcon
} from '@mui/icons-material';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>SoftNexa - Modern SaaS Solutions</title>
      </Head>

      <Header />

      <Box component="main" sx={{ bgcolor: 'background.default' }}>
        <Container maxWidth="lg" sx={{ pt: 4, pb: 6 }}>
        {/* 2️⃣ Hero Section */}
        <Grid container spacing={4} alignItems="center" sx={{ my: 4, textAlign: { xs: 'center', md: 'left' } }}>
          <Grid item xs={12} md={6}>
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 800, background: 'linear-gradient(90deg, #556cd6, #19857b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Empowering your business with modern SaaS solutions.
            </Typography>
            <Typography variant="h5" color="text.secondary" paragraph>
              SoftNexBd helps training centers and companies automate their workflow effortlessly.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
              <Button variant="contained" size="large" sx={{ borderRadius: '50px', px: 4 }}>Get Started</Button>
              <Button variant="outlined" size="large" startIcon={<PlayCircleOutlineIcon />} sx={{ borderRadius: '50px', px: 4 }}>Watch Demo</Button>
            </Stack>
          </Grid>
          
        </Grid>

        {/* 3️⃣ Product Highlights */}
        <Box id="products" sx={{ my: 10 }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center', mb: 6 }}>
            Explore Our Solutions
          </Typography>
          <Grid container spacing={4}>
            {[
              { icon: <DashboardIcon fontSize="large" color="primary" />, title: 'Training Center SaaS', description: 'A short description of the Training Center SaaS.' },
              { icon: <GroupIcon fontSize="large" color="primary" />, title: 'HR Management SaaS', description: 'A short description of the HR Management SaaS.' },
              { icon: <SchoolIcon fontSize="large" color="primary" />, title: 'Learning Management System', description: 'A short description of the Learning Management System.' },
            ].map((product) => (
              <Grid item size={4} key={product.title}>
                <Card sx={{
                  height: '100%', transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                    borderColor: 'primary.main'
                  }
                }}>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Box sx={{ mb: 2 }}>{product.icon}</Box>
                    <Typography variant="h5" component="h3" gutterBottom>{product.title}</Typography>
                    <Typography color="text.secondary">{product.description}</Typography>
                    <Button sx={{ mt: 2 }}>Learn More</Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* 4️⃣ Features Section */}
        <Grid container spacing={4} alignItems="center" sx={{ my: 10 }}>
          <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
              Manage courses, students, and payments from one place.
            </Typography>
            <Grid container spacing={3} sx={{ mt: 3 }}>
              {[
                { icon: <CloudIcon />, text: 'Cloud Hosted' },
                { icon: <PaymentIcon />, text: 'Secure Payments' },
                { icon: <ApartmentIcon />, text: 'Multi-tenant' },
                { icon: <AnalyticsIcon />, text: 'Analytics Dashboard' },
              ].map((feature) => (
                <Grid item xs={6} key={feature.text}>
                  <Paper variant="outlined" sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, height: '100%' }}>
                    <Box sx={{ color: 'primary.main' }}>{feature.icon}</Box>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {feature.text}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
          
        </Grid>

        {/* 5️⃣ Pricing Plans */}
        <Box id="pricing" sx={{ my: 10, textAlign: 'center' }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>Pricing Plans</Typography>
          <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
            {[{ name: 'Starter', price: '$29', features: ['Feature 1', 'Feature 2'], popular: false }, { name: 'Pro', price: '$79', features: ['Feature 1', 'Feature 2', 'Feature 3'], popular: true }, { name: 'Enterprise', price: 'Contact Us', features: ['All Features', 'Dedicated Support'], popular: false }].map((plan) => (
              <Grid item xs={12} sm={6} md={4} key={plan.name}>
                <Card sx={{
                  transform: plan.popular ? 'scale(1.05)' : 'none',
                  border: plan.popular ? (theme) => `2px solid ${theme.palette.primary.main}` : 'none',
                  position: 'relative',
                  transition: '0.3s',
                  '&:hover': {
                    transform: plan.popular ? 'scale(1.1)' : 'scale(1.05)',
                    boxShadow: 8,
                  }
                }}>
                  {plan.popular && (
                    <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
                      <StarIcon color="warning" />
                    </Box>
                  )}
                  <CardContent >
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
                    <Button variant={plan.popular ? "contained" : "outlined"} size="large" sx={{ borderRadius: '50px', width: '80%' }}>
                      Start Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* 6️⃣ Testimonials */}
        <Box sx={{ my: 10, textAlign: 'center' }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>What Our Clients Say</Typography>
          <Grid container spacing={4} sx={{ mt: 4 }}>
            {[
              { name: 'Client One', company: 'Company A', quote: '"This is a great product!"', avatar: '/avatars/1.jpg' },
              { name: 'Client Two', company: 'Company B', quote: '"Changed our workflow for the better."', avatar: '/avatars/2.jpg' },
              { name: 'Client Three', company: 'Company C', quote: '"Highly recommended."', avatar: '/avatars/3.jpg' },
            ].map((testimonial) => (
              <Grid item xs={12} md={4} key={testimonial.name}>
                <Paper elevation={0} sx={{ p: 3, bgcolor: 'grey.100', borderRadius: 4, height: '100%' }}>
                  <FormatQuoteIcon color="disabled" sx={{ fontSize: 40, transform: 'rotate(180deg)' }} />
                  <Avatar src={testimonial.avatar} alt={testimonial.name} sx={{ width: 56, height: 56, margin: '0 auto 16px' }} />
                  <Typography variant="body1" fontStyle="italic">{testimonial.quote}</Typography>
                  <Rating value={5} readOnly sx={{ my: 2 }} />
                  <Typography variant="subtitle2" display="block" sx={{ fontWeight: 'bold' }}>{testimonial.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{testimonial.company}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* 7️⃣ CTA Banner */}
        <Paper sx={{
          p: { xs: 4, sm: 6 }, my: 10, textAlign: 'center', color: 'white', borderRadius: 4,
          background: 'linear-gradient(45deg, #556cd6 30%, #19857b 90%)'
        }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
            Start your free 7-day trial today.
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, opacity: 0.9 }}>
            No credit card required. Cancel anytime.
          </Typography>
          <Button variant="contained" color="secondary" size="large" sx={{ mt: 4, borderRadius: '50px', px: 5, py: 1.5, bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.200' } }}>
            Get Started
          </Button>
        </Paper>
      </Container>
      </Box>

      <Footer />
    </>
  )
}
