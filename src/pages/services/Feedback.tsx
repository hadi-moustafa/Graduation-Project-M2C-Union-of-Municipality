import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert,
  CircularProgress,
  Paper,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface Municipality {
  _id: string;
  name: string;
  services: number;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Feedback: React.FC = () => {
  const navigate = useNavigate();
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      console.log('Submitting feedback with data:', {
        municipalityId: selectedMunicipality,
        serviceName: selectedService,
        subject,
        message,
      });

      const response = await fetch(`${API_BASE_URL}/service-feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          municipalityId: selectedMunicipality,
          serviceName: selectedService,
          subject,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit feedback');
      }

      console.log('Feedback submitted successfully:', data);
      setSuccess('Feedback submitted successfully!');
      // Reset form
      setSelectedMunicipality('');
      setSelectedService('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error('Error submitting feedback:', err);
      setError(err instanceof Error ? err.message : 'An error occurred while submitting feedback');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Service Feedback
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Please provide your feedback about the services provided by your municipality.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Select Municipality</InputLabel>
                <Select
                  value={selectedMunicipality}
                  label="Select Municipality"
                  onChange={(e) => setSelectedMunicipality(e.target.value)}
                >
                  {municipalities.map((municipality) => (
                    <MenuItem key={municipality._id} value={municipality._id}>
                      {municipality.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Select Service</InputLabel>
                <Select
                  value={selectedService}
                  label="Select Service"
                  onChange={(e) => setSelectedService(e.target.value)}
                  disabled={!selectedMunicipality}
                >
                  <MenuItem value="waste-collection">Waste Collection</MenuItem>
                  <MenuItem value="street-lighting">Street Lighting</MenuItem>
                  <MenuItem value="water-supply">Water Supply</MenuItem>
                  <MenuItem value="public-parks">Public Parks</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                disabled={!selectedService}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Message"
                multiline
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={!selectedService}
              />
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/services/available')}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={submitting || !selectedMunicipality || !selectedService || !subject || !message}
                >
                  {submitting ? 'Submitting...' : 'Submit Feedback'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default Feedback; 