import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Checkbox,
  Grid,
  Chip,
  Alert,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  FormGroup,
  CircularProgress,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Send as SendIcon,
  Warning as WarningIcon,
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
}));

const EmergencyHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: '#d32f2f',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  borderRadius: theme.spacing(1),
  marginBottom: theme.spacing(3),
}));

interface Municipality {
  _id: string;
  name: string;
  region: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const EmergencyAlert = () => {
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [selectedMunicipalities, setSelectedMunicipalities] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMunicipalities();
  }, []);

  const fetchMunicipalities = async () => {
    try {
      setLoading(true);
      setError(null);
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

  const handleSelectMunicipality = (municipalityId: string) => {
    setSelectedMunicipalities(prev =>
      prev.includes(municipalityId)
        ? prev.filter(id => id !== municipalityId)
        : [...prev, municipalityId]
    );
  };

  const handleSelectAll = () => {
    if (selectedMunicipalities.length === municipalities.length) {
      setSelectedMunicipalities([]);
    } else {
      setSelectedMunicipalities(municipalities.map(m => m._id));
    }
  };

  const handleSendAlert = () => {
    if (!message.trim()) {
      setError('Please enter an emergency message');
      return;
    }
    if (selectedMunicipalities.length === 0) {
      setError('Please select at least one municipality');
      return;
    }
    setShowConfirmation(true);
  };

  const handleConfirmSend = async () => {
    try {
      setLoading(true);
      setError(null);

      // TODO: Implement actual emergency alert sending logic
      // For now, we'll just simulate a successful send
      await new Promise(resolve => setTimeout(resolve, 1000));

      setShowConfirmation(false);
      setShowSuccess(true);
      setMessage('');
      setSelectedMunicipalities([]);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while sending the alert');
    } finally {
      setLoading(false);
    }
  };

  if (loading && municipalities.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Emergency Alert
      </Typography>

      <StyledPaper>
        <EmergencyHeader>
          <WarningIcon sx={{ fontSize: 40 }} />
          <Typography variant="h6">
            Send Emergency Alert to Municipalities
          </Typography>
        </EmergencyHeader>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {showSuccess && (
          <Alert 
            severity="success" 
            sx={{ mb: 2 }}
            icon={<CheckCircleIcon />}
          >
            Emergency alert sent successfully to {selectedMunicipalities.length} municipalities
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Emergency Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your emergency message here..."
              variant="outlined"
              sx={{ mb: 3 }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                Select Municipalities
              </Typography>
              <Button
                variant="outlined"
                onClick={handleSelectAll}
                size="small"
              >
                {selectedMunicipalities.length === municipalities.length ? 'Deselect All' : 'Select All'}
              </Button>
            </Box>

            <List>
              {municipalities.map((municipality) => (
                <ListItem
                  key={municipality._id}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    mb: 1,
                  }}
                >
                  <Checkbox
                    checked={selectedMunicipalities.includes(municipality._id)}
                    onChange={() => handleSelectMunicipality(municipality._id)}
                  />
                  <ListItemAvatar>
                    <Avatar>{municipality.name.charAt(0)}</Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={municipality.name}
                    secondary={
                      <Chip
                        label={municipality.region}
                        size="small"
                        sx={{ mt: 0.5 }}
                      />
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2, backgroundColor: '#fff3e0' }}>
              <Typography variant="h6" gutterBottom>
                Emergency Alert Guidelines
              </Typography>
              <Typography variant="body2" paragraph>
                • Use clear and concise language
              </Typography>
              <Typography variant="body2" paragraph>
                • Include specific instructions
              </Typography>
              <Typography variant="body2" paragraph>
                • Mention any immediate actions required
              </Typography>
              <Typography variant="body2" paragraph>
                • Provide contact information if needed
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="contained"
            color="error"
            size="large"
            startIcon={<WarningIcon />}
            onClick={handleSendAlert}
            disabled={!message.trim() || selectedMunicipalities.length === 0 || loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Send Emergency Alert'}
          </Button>
        </Box>
      </StyledPaper>

      <Dialog
        open={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Confirm Emergency Alert
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" paragraph>
            You are about to send an emergency alert to {selectedMunicipalities.length} municipalities:
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Message: {message}
          </Typography>
          <Typography variant="body2" color="error">
            This action cannot be undone. Are you sure you want to proceed?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowConfirmation(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmSend}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Send Alert'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EmergencyAlert; 