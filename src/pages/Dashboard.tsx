import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
} from '@mui/material';
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';

const LEBANON_CENTER = { lat: 33.8547, lng: 35.8623 };
const MAP_CONTAINER_STYLE = { width: '100%', height: '350px' };
const GOOGLE_MAPS_API_KEY = 'AIzaSyCMXnGn0WzH1YOe7mHQVoQpysTg375Ideo';

const Dashboard: React.FC = () => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" gutterBottom>
              Welcome to DGLAC
            </Typography>
            <Typography variant="body1">
              This is your dashboard where you can manage your municipal services and resources.
            </Typography>
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                Lebanon Map
              </Typography>
              {isLoaded ? (
                <GoogleMap
                  mapContainerStyle={MAP_CONTAINER_STYLE}
                  center={LEBANON_CENTER}
                  zoom={8}
                />
              ) : (
                <Typography>Loading map...</Typography>
              )}
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" gutterBottom>
              Quick Actions
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">
                • View Available Services
              </Typography>
              <Typography variant="body2">
                • Check Municipal Resources
              </Typography>
              <Typography variant="body2">
                • Update Profile
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard; 