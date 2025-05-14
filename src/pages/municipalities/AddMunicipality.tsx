import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

interface MunicipalityData {
  name: string;
  governor: string;
  governorate: string;
  population: number;
  area: number;
  budget: number;
  status: 'Active' | 'Inactive';
  projects: number;
  complaints: number;
  services: number;
}

const initialFormData: MunicipalityData = {
  name: '',
  governor: '',
  governorate: '',
  population: 0,
  area: 0,
  budget: 0,
  status: 'Active',
  projects: 0,
  complaints: 0,
  services: 0,
};

const AddMunicipality: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<MunicipalityData>(initialFormData);

  const handleInputChange = (field: keyof MunicipalityData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateStep = (step: number): boolean => {
    setError(null);
    
    switch (step) {
      case 1:
        if (!formData.name || !formData.governor || !formData.governorate) {
          setError('Please fill in all required fields');
          return false;
        }
        break;
      case 2:
        if (formData.population < 0 || formData.area < 0 || formData.budget < 0) {
          setError('Values cannot be negative');
          return false;
        }
        break;
      case 3:
        if (formData.projects < 0 || formData.complaints < 0 || formData.services < 0) {
          setError('Values cannot be negative');
          return false;
        }
        break;
    }
    return true;
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentStep(prev => prev - 1);
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/municipalities');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/municipalities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          population: Number(formData.population),
          area: Number(formData.area),
          budget: Number(formData.budget),
          projects: Number(formData.projects),
          complaints: Number(formData.complaints),
          services: Number(formData.services),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create municipality');
      }

      navigate('/municipalities');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while creating the municipality');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Basic Information
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    label="Name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    error={!formData.name}
                    helperText={!formData.name ? 'Name is required' : ''}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    label="Governor"
                    value={formData.governor}
                    onChange={(e) => handleInputChange('governor', e.target.value)}
                    error={!formData.governor}
                    helperText={!formData.governor ? 'Governor is required' : ''}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    label="Governorate"
                    value={formData.governorate}
                    onChange={(e) => handleInputChange('governorate', e.target.value)}
                    error={!formData.governorate}
                    helperText={!formData.governorate ? 'Governorate is required' : ''}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={formData.status}
                      label="Status"
                      onChange={(e) => handleInputChange('status', e.target.value as 'Active' | 'Inactive')}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Demographics
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Population"
                    value={formData.population}
                    onChange={(e) => handleInputChange('population', Number(e.target.value))}
                    inputProps={{ min: 0 }}
                    error={formData.population < 0}
                    helperText={formData.population < 0 ? 'Population cannot be negative' : ''}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Area (km²)"
                    value={formData.area}
                    onChange={(e) => handleInputChange('area', Number(e.target.value))}
                    inputProps={{ min: 0 }}
                    error={formData.area < 0}
                    helperText={formData.area < 0 ? 'Area cannot be negative' : ''}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Budget ($)"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', Number(e.target.value))}
                    inputProps={{ min: 0 }}
                    error={formData.budget < 0}
                    helperText={formData.budget < 0 ? 'Budget cannot be negative' : ''}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Resources
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Projects"
                    value={formData.projects}
                    onChange={(e) => handleInputChange('projects', Number(e.target.value))}
                    inputProps={{ min: 0 }}
                    error={formData.projects < 0}
                    helperText={formData.projects < 0 ? 'Projects cannot be negative' : ''}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Complaints"
                    value={formData.complaints}
                    onChange={(e) => handleInputChange('complaints', Number(e.target.value))}
                    inputProps={{ min: 0 }}
                    error={formData.complaints < 0}
                    helperText={formData.complaints < 0 ? 'Complaints cannot be negative' : ''}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    required
                    type="number"
                    label="Services"
                    value={formData.services}
                    onChange={(e) => handleInputChange('services', Number(e.target.value))}
                    inputProps={{ min: 0 }}
                    error={formData.services < 0}
                    helperText={formData.services < 0 ? 'Services cannot be negative' : ''}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Add New Municipality
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Stepper activeStep={currentStep - 1} sx={{ mb: 4 }}>
          <Step>
            <StepLabel>Basic Information</StepLabel>
          </Step>
          <Step>
            <StepLabel>Demographics</StepLabel>
          </Step>
          <Step>
            <StepLabel>Resources</StepLabel>
          </Step>
        </Stepper>

        <Box component="form" onSubmit={handleSubmit}>
          {renderStepContent()}

          <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              type="button"
              variant="outlined"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            {currentStep > 1 && (
              <Button
                type="button"
                variant="outlined"
                onClick={handleBack}
                disabled={isSubmitting}
              >
                Back
              </Button>
            )}
            {currentStep < 3 ? (
              <Button
                type="button"
                variant="contained"
                color="primary"
                onClick={handleNext}
                disabled={isSubmitting}
              >
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Municipality'}
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default AddMunicipality; 