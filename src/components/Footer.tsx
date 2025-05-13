import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  Divider,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  padding: theme.spacing(6, 0),
  marginTop: 'auto',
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

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Container maxWidth="lg">
        <GridContainer>
          <GridItem>
            <Typography variant="h6" gutterBottom>
              Contact Us
            </Typography>
            <Typography variant="body2">
              Address: Adlieh, Beirut
            </Typography>
            <Typography variant="body2">
              Phone: 01610140
            </Typography>
          </GridItem>
          <GridItem>
            <Typography variant="h6" gutterBottom>
              Working Hours
            </Typography>
            <Typography variant="body2">
              Monday to Thursday: 8:00 a.m. till 3:30 p.m.
            </Typography>
            <Typography variant="body2">
              Friday: 8:00 a.m. till 1:00 p.m.
            </Typography>
          </GridItem>
          <GridItem>
            <Typography variant="h6" gutterBottom>
              Useful Links
            </Typography>
            <Link href="#" color="inherit" display="block">
              Directorate General of Internal Security Forces
            </Link>
            <Link href="#" color="inherit" display="block">
              The Mukhtars Cooperative Fund in Lebanon
            </Link>
            <Link href="#" color="inherit" display="block">
              Lebanese Ministry of Interior and Municipalities
            </Link>
          </GridItem>
        </GridContainer>
        <Divider sx={{ my: 3, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
        <Typography variant="body2" align="center">
          © {new Date().getFullYear()} All Rights Reserved to DGLAC
        </Typography>
      </Container>
    </FooterContainer>
  );
};

export default Footer; 