import { useState, useEffect, lazy, Suspense } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Stack,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  Warning as WarningIcon,
  ArrowForward as ArrowForwardIcon,
  LocationCity as LocationCityIcon,
  EmojiEvents as EmojiEventsIcon,
  Speed as SpeedIcon,
  LocationOn as LocationOnIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { ErrorBoundary } from 'react-error-boundary';

// Styled Components
const HeroSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.primary.dark} 90%)`,
  color: 'white',
  padding: theme.spacing(8, 0),
  marginBottom: theme.spacing(6),
  borderRadius: theme.spacing(2),
  position: 'relative',
  overflow: 'hidden',
  minHeight: '500px',
  display: 'flex',
  alignItems: 'center',
}));

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  borderRadius: theme.spacing(2),
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.15)',
  },
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  background: 'white',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
}));

const StatCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  background: 'white',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
}));

const MapWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  background: theme.palette.grey[50],
  position: 'relative',
}));

const StyledMapContainer = styled(Box)(({ theme }) => ({
  height: '500px',
  width: '100%',
  borderRadius: theme.spacing(2),
  overflow: 'hidden',
  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  '& .leaflet-container': {
    height: '100%',
    width: '100%',
  },
}));

// Lazy load the Map component
const Map = lazy(() => import('../components/Map'));

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const stats = [
    { icon: <LocationCityIcon sx={{ fontSize: 40, color: 'primary.main' }} />, value: 24, label: 'Municipalities', suffix: '' },
    { icon: <AssignmentIcon sx={{ fontSize: 40, color: 'primary.main' }} />, value: 156, label: 'Active Projects', suffix: '' },
    { icon: <WarningIcon sx={{ fontSize: 40, color: 'primary.main' }} />, value: 89, label: 'Open Complaints', suffix: '' },
    { icon: <PeopleIcon sx={{ fontSize: 40, color: 'primary.main' }} />, value: 2.4, label: 'Total Population', suffix: 'M' },
  ];

  const features = [
    {
      icon: <LocationCityIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Municipality Management',
      description: 'Efficiently manage and monitor all municipalities in one place',
    },
    {
      icon: <AssignmentIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Project Tracking',
      description: 'Track progress and manage resources for all ongoing projects',
    },
    {
      icon: <WarningIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Complaint Resolution',
      description: 'Quick and efficient handling of citizen complaints',
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Performance Analytics',
      description: 'Real-time analytics and insights for better decision making',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
              >
                <Typography variant="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'white' }}>
                  Smart Municipality Management
                </Typography>
                <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, color: 'white' }}>
                  Streamline your municipal operations with our comprehensive management platform
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate('/municipalities')}
                  sx={{ borderRadius: 2, px: 4, py: 1.5 }}
                >
                  Get Started
                </Button>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Box
                  component="img"
                  src="/images/HomePageLandscape.jpeg"
                  alt="Municipality Management"
                  sx={{
                    width: '100%',
                    maxWidth: 500,
                    height: 'auto',
                    borderRadius: 2,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    display: { xs: 'none', md: 'block' },
                  }}
                />
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <Grid container spacing={3}>
            {stats.map((stat, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div variants={fadeInUp}>
                  <StatCard>
                    <Box sx={{ mb: 2 }}>{stat.icon}</Box>
                    <Typography variant="h3" color="primary" gutterBottom>
                      <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                    </Typography>
                    <Typography variant="h6" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </StatCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Features Section */}
      <Box sx={{ bgcolor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <Typography variant="h3" align="center" gutterBottom sx={{ mb: 6 }}>
              Key Features
            </Typography>
            <Grid container spacing={4}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <motion.div variants={fadeInUp}>
                    <FeatureCard>
                      <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                      <Typography variant="h5" gutterBottom>
                        {feature.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </FeatureCard>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* Quick Access Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <Typography variant="h3" align="center" gutterBottom sx={{ mb: 6 }}>
            Quick Access
          </Typography>
          <Grid container spacing={4}>
            {[
              { title: 'Municipalities', path: '/municipalities', icon: <LocationCityIcon /> },
              { title: 'Projects', path: '/projects', icon: <AssignmentIcon /> },
              { title: 'Complaints', path: '/complaints', icon: <WarningIcon /> },
              { title: 'Reports', path: '/reports', icon: <EmojiEventsIcon /> },
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div variants={fadeInUp}>
                  <StyledCard onClick={() => navigate(item.path)}>
                    <CardContent sx={{ textAlign: 'center', py: 4 }}>
                      <Box sx={{ mb: 2 }}>{item.icon}</Box>
                      <Typography variant="h5" gutterBottom>
                        {item.title}
                      </Typography>
                      <Button
                        variant="text"
                        endIcon={<ArrowForwardIcon />}
                        sx={{ mt: 2 }}
                      >
                        Access
                      </Button>
                    </CardContent>
                  </StyledCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Map Section */}
      <MapWrapper>
        <Container maxWidth="lg">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <Typography variant="h3" align="center" gutterBottom sx={{ mb: 6 }}>
              South Lebanon Municipalities
            </Typography>
            <Grid container spacing={4}>
              <Grid item xs={12}>
                <motion.div variants={fadeInUp}>
                  <StyledMapContainer>
                    <Suspense 
                      fallback={
                        <Box 
                          sx={{ 
                            height: '500px', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            bgcolor: 'grey.100',
                            borderRadius: 2
                          }}
                        >
                          <Typography variant="h6" color="text.secondary">
                            Loading map...
                          </Typography>
                        </Box>
                      }
                    >
                      <ErrorBoundary fallback={
                        <Box 
                          sx={{ 
                            height: '500px', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            bgcolor: 'error.light',
                            borderRadius: 2
                          }}
                        >
                          <Typography variant="h6" color="error">
                            Failed to load map. Please refresh the page.
                          </Typography>
                        </Box>
                      }>
                        <Map />
                      </ErrorBoundary>
                    </Suspense>
                  </StyledMapContainer>
                </motion.div>
              </Grid>
            </Grid>
          </motion.div>
        </Container>
      </MapWrapper>
    </Box>
  );
};

export default Home; 