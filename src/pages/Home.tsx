import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Box,
  Button,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(45deg, #1a237e 30%, #283593 90%)',
  color: 'white',
  padding: theme.spacing(8, 0),
  marginBottom: theme.spacing(4),
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -8,
    left: 0,
    width: 60,
    height: 3,
    backgroundColor: theme.palette.primary.main,
  },
}));

const GridContainer = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(12, 1fr)',
  gap: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
  },
}));

const GridItem = styled(Box)(({ theme }) => ({
  gridColumn: 'span 4',
  [theme.breakpoints.down('sm')]: {
    gridColumn: 'span 12',
  },
}));

const MainContent = styled(Box)(({ theme }) => ({
  gridColumn: 'span 8',
  [theme.breakpoints.down('md')]: {
    gridColumn: 'span 12',
  },
}));

const Sidebar = styled(Box)(({ theme }) => ({
  gridColumn: 'span 4',
  [theme.breakpoints.down('md')]: {
    gridColumn: 'span 12',
  },
}));

const NewsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: theme.spacing(3),
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
  },
}));

const Home: React.FC = () => {
  const newsItems = [
    {
      title: 'Latest News Item 1',
      image: 'https://via.placeholder.com/300x200',
      date: 'Oct 16, 2024',
      description: 'Description of the latest news item...',
    },
    {
      title: 'Latest News Item 2',
      image: 'https://via.placeholder.com/300x200',
      date: 'Jul 22, 2024',
      description: 'Description of another news item...',
    },
    {
      title: 'Latest News Item 3',
      image: 'https://via.placeholder.com/300x200',
      date: 'Jan 04, 2024',
      description: 'Description of a third news item...',
    },
  ];

  return (
    <>
      <HeroSection>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom>
            General Directorate of Local Administrations and Councils
          </Typography>
          <Typography variant="h5" gutterBottom>
            Ministry of Interior and Municipalities
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            sx={{ mt: 2 }}
          >
            Learn More
          </Button>
        </Container>
      </HeroSection>

      <Container maxWidth="lg">
        <GridContainer>
          <MainContent>
            <SectionTitle variant="h4">Latest News</SectionTitle>
            <NewsGrid>
              {newsItems.map((item, index) => (
                <Card key={index}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.image}
                    alt={item.title}
                  />
                  <CardContent>
                    <Typography variant="caption" color="text.secondary">
                      {item.date}
                    </Typography>
                    <Typography variant="h6" gutterBottom>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </NewsGrid>
          </MainContent>

          <Sidebar>
            <SectionTitle variant="h4">Quick Links</SectionTitle>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Contact Information
                </Typography>
                <Typography variant="body2" paragraph>
                  Address: Adlieh, Beirut
                </Typography>
                <Typography variant="body2" paragraph>
                  Working Hours:
                </Typography>
                <Typography variant="body2">
                  Monday to Thursday: 8:00 a.m. till 3:30 p.m.
                </Typography>
                <Typography variant="body2">
                  Friday: 8:00 a.m. till 1:00 p.m.
                </Typography>
              </CardContent>
            </Card>
          </Sidebar>
        </GridContainer>
      </Container>
    </>
  );
};

export default Home; 