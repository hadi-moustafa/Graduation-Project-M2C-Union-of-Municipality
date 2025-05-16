import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  CircularProgress,
  Alert,
} from '@mui/material';

interface Municipality {
  _id: string;
  name: string;
  governor: string;
  governorate: string;
  status: 'Active' | 'Inactive';
  services: number;
}

interface Service {
  id: string;
  name: string;
  description: string;
  municipality: string;
  status: 'Available' | 'Unavailable';
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AvailableServices: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch municipalities from the backend
  useEffect(() => {
    const fetchMunicipalities = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/municipalities`);
        if (!response.ok) {
          throw new Error('Failed to fetch municipalities');
        }
        const data = await response.json();
        setMunicipalities(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching municipalities');
      } finally {
        setLoading(false);
      }
    };

    fetchMunicipalities();
  }, []);

  // Placeholder services - to be replaced with actual service data later
  const placeholderServices: Service[] = [
    {
      id: '1',
      name: 'Service Coming Soon',
      description: 'This service will be available soon. Check back later for updates.',
      municipality: selectedMunicipality === 'all' ? 'All Municipalities' : municipalities.find(m => m._id === selectedMunicipality)?.name || '',
      status: 'Unavailable',
    }
  ];

  const handleViewDetails = (service: Service) => {
    setSelectedService(service);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedService(null);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Available Services
      </Typography>
      <Box sx={{ mb: 4 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Select Municipality</InputLabel>
          <Select
            value={selectedMunicipality}
            label="Select Municipality"
            onChange={(e) => setSelectedMunicipality(e.target.value)}
          >
            <MenuItem value="all">All Municipalities</MenuItem>
            {municipalities.map((municipality) => (
              <MenuItem key={municipality._id} value={municipality._id}>
                {municipality.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Grid container spacing={3}>
        {placeholderServices.map((service) => (
          <Grid item xs={12} sm={6} md={4} key={service.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {service.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {service.description}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Municipality: {service.municipality}
                </Typography>
                <Chip
                  label={service.status}
                  color={service.status === 'Available' ? 'success' : 'default'}
                  size="small"
                  sx={{ mt: 1 }}
                />
              </CardContent>
              <CardActions>
                <Button 
                  size="small" 
                  color="primary"
                  onClick={() => handleViewDetails(service)}
                >
                  View Details
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog 
        open={openDialog} 
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h5" component="div">
            {selectedService?.name}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Service Details
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="body1" paragraph>
              <strong>Description:</strong> {selectedService?.description}
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Municipality:</strong> {selectedService?.municipality}
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Status:</strong>{' '}
              <Chip
                label={selectedService?.status}
                color={selectedService?.status === 'Available' ? 'success' : 'default'}
                size="small"
              />
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AvailableServices; 