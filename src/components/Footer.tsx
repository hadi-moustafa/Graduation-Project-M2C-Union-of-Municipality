import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  Divider,
  Grid,
  IconButton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  padding: theme.spacing(6, 0),
  marginTop: 'auto',
}));

const FooterLink = styled(Link)(({ theme }) => ({
  color: 'white',
  textDecoration: 'none',
  display: 'block',
  marginBottom: theme.spacing(1),
  '&:hover': {
    textDecoration: 'underline',
  },
}));

const SocialIconButton = styled(IconButton)(({ theme }) => ({
  color: 'white',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
}));

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Contact Us
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Address: Adlieh, Beirut
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Phone: 01610140
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Email: info@union-municipalities.gov.lb
            </Typography>
            <Box sx={{ mt: 2 }}>
              <SocialIconButton>
                <FacebookIcon />
              </SocialIconButton>
              <SocialIconButton>
                <TwitterIcon />
              </SocialIconButton>
              <SocialIconButton>
                <LinkedInIcon />
              </SocialIconButton>
              <SocialIconButton>
                <InstagramIcon />
              </SocialIconButton>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Working Hours
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Monday to Thursday: 8:00 a.m. till 3:30 p.m.
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Friday: 8:00 a.m. till 1:00 p.m.
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Saturday and Sunday: Closed
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Useful Links
            </Typography>
            <FooterLink href="#" target="_blank" rel="noopener noreferrer">
              Directorate General of Internal Security Forces
            </FooterLink>
            <FooterLink href="#" target="_blank" rel="noopener noreferrer">
              The Mukhtars Cooperative Fund in Lebanon
            </FooterLink>
            <FooterLink href="#" target="_blank" rel="noopener noreferrer">
              Lebanese Ministry of Interior and Municipalities
            </FooterLink>
            <FooterLink href="#" target="_blank" rel="noopener noreferrer">
              Lebanese Government Portal
            </FooterLink>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography variant="body2">
            © {new Date().getFullYear()} All Rights Reserved to Union of Municipalities
          </Typography>
          <Box>
            <FooterLink href="#" sx={{ display: 'inline', mr: 2 }}>
              Privacy Policy
            </FooterLink>
            <FooterLink href="#" sx={{ display: 'inline' }}>
              Terms of Service
            </FooterLink>
          </Box>
        </Box>
      </Container>
    </FooterContainer>
  );
};

export default Footer; 