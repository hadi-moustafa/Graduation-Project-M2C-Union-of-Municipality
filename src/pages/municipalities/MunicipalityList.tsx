import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Button,
  Box,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  CardActions,
  InputAdornment,
  Chip,
  Stack,
  CircularProgress,
  Alert,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon, Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface Municipality {
  _id: string;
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
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

interface MunicipalityFormData {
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

const API_BASE_URL = 'http://localhost:5000/api';

const initialFormData: MunicipalityFormData = {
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

const MunicipalityList: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedMunicipality, setSelectedMunicipality] = useState<Municipality | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<MunicipalityFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const fetchMunicipalities = async (search?: string) => {
    try {
      setLoading(true);
      setError(null);
      const url = search 
        ? `${API_BASE_URL}/municipalities?search=${encodeURIComponent(search)}`
        : `${API_BASE_URL}/municipalities`;
      const response = await fetch(url);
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

  useEffect(() => {
    fetchMunicipalities();
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (searchQuery) {
        fetchMunicipalities(searchQuery);
      } else {
        fetchMunicipalities();
      }
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const handleEdit = (municipality: Municipality) => {
    setSelectedMunicipality(municipality);
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/municipalities/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete municipality');
      }

      setMunicipalities(prev => prev.filter(m => m._id !== id));
      setDeleteDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while deleting the municipality');
    }
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedMunicipality(null);
    setCurrentStep(1);
    setFormData(initialFormData);
  };

  const handleInputChange = (field: keyof MunicipalityFormData, value: string | number) => {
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

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSave = async () => {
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

      setMunicipalities(prev => [...prev, data]);
      handleClose();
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
        );

      case 2:
        return (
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
        );

      case 3:
        return (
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
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Municipalities</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
        >
          Add New Municipality
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search municipalities..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {municipalities.map((municipality) => (
            <Grid item xs={12} md={6} lg={4} key={municipality._id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      {municipality.name}
                    </Typography>
                    <Chip
                      label={municipality.status}
                      color={municipality.status === 'Active' ? 'success' : 'error'}
                      size="small"
                    />
                  </Box>
                  <Stack spacing={1}>
                    <Typography variant="body2" color="text.secondary">
                      Governor: {municipality.governor}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Governorate: {municipality.governorate}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Population: {municipality.population.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Area: {municipality.area} km²
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Budget: ${municipality.budget.toLocaleString()}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                      <Chip
                        label={`${municipality.projects} Projects`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      <Chip
                        label={`${municipality.complaints} Complaints`}
                        size="small"
                        color="error"
                        variant="outlined"
                      />
                      <Chip
                        label={`${municipality.services} Services`}
                        size="small"
                        color="success"
                        variant="outlined"
                      />
                    </Box>
                  </Stack>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={() => handleEdit(municipality)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => {
                      setSelectedMunicipality(municipality);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    Delete
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedMunicipality ? 'Edit Municipality' : 'Add New Municipality'}
        </DialogTitle>
        <DialogContent>
          {!selectedMunicipality && (
            <Stepper activeStep={currentStep - 1} sx={{ mb: 4, mt: 2 }}>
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
          )}
          {selectedMunicipality ? (
            // Edit form content
            <Box sx={{ mt: 2 }}>
              {/* Add your edit form fields here */}
            </Box>
          ) : (
            // Add form content
            <Box sx={{ mt: 2 }}>
              {renderStepContent()}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          {!selectedMunicipality && currentStep > 1 && (
            <Button onClick={handleBack}>Back</Button>
          )}
          {!selectedMunicipality ? (
            currentStep < 3 ? (
              <Button onClick={handleNext} variant="contained" color="primary">
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSave}
                variant="contained"
                color="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Municipality'}
              </Button>
            )
          ) : (
            <Button
              onClick={handleSave}
              variant="contained"
              color="primary"
              disabled={isSubmitting}
            >
              Save Changes
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete {selectedMunicipality?.name}?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={() => selectedMunicipality && handleDelete(selectedMunicipality._id)}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MunicipalityList; 