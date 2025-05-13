import React, { useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tooltip,
  Grid,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
} from '@mui/icons-material';

interface Service {
  id: number;
  name: string;
  description: string;
  status: 'Active' | 'Inactive' | 'Maintenance';
  municipalityId: number;
  category: string;
  lastUpdated: string;
}

interface Municipality {
  id: number;
  name: string;
}

const ServiceList: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<number | ''>('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - replace with API calls later
  const municipalities: Municipality[] = [
    { id: 1, name: 'Beirut' },
    { id: 2, name: 'Tripoli' },
  ];

  const services: Service[] = [
    {
      id: 1,
      name: 'Waste Collection',
      description: 'Regular waste collection service',
      status: 'Active',
      municipalityId: 1,
      category: 'Sanitation',
      lastUpdated: '2024-03-15',
    },
    {
      id: 2,
      name: 'Street Lighting',
      description: 'Public street lighting maintenance',
      status: 'Maintenance',
      municipalityId: 1,
      category: 'Infrastructure',
      lastUpdated: '2024-03-14',
    },
    // Add more mock data as needed
  ];

  const handleMunicipalityChange = (event: any) => {
    setSelectedMunicipality(event.target.value);
  };

  const handleOpenDialog = (service?: Service) => {
    if (service) {
      setSelectedService(service);
    } else {
      setSelectedService({
        id: 0,
        name: '',
        description: '',
        status: 'Active',
        municipalityId: selectedMunicipality as number,
        category: '',
        lastUpdated: new Date().toISOString().split('T')[0],
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedService(null);
  };

  const handleSaveService = () => {
    // Implement save functionality
    console.log('Save service:', selectedService);
    handleCloseDialog();
  };

  const handleDeleteService = (id: number) => {
    // Implement delete functionality
    console.log('Delete service:', id);
  };

  const getMunicipalityServices = () => {
    if (!selectedMunicipality) return [];
    return services.filter((s) => s.municipalityId === selectedMunicipality);
  };

  const getStatusColor = (status: Service['status']) => {
    const colors = {
      Active: 'success',
      Inactive: 'error',
      Maintenance: 'warning',
    };
    return colors[status];
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Available Services
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth>
            <InputLabel>Select Municipality</InputLabel>
            <Select
              value={selectedMunicipality}
              onChange={handleMunicipalityChange}
            >
              {municipalities.map((municipality) => (
                <MenuItem key={municipality.id} value={municipality.id}>
                  {municipality.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              label="Search Services"
              variant="outlined"
              size="small"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
            >
              Add Service
            </Button>
          </Box>
        </Grid>

        {selectedMunicipality && (
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Description</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Last Updated</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {getMunicipalityServices().map((service) => (
                      <TableRow key={service.id}>
                        <TableCell>{service.name}</TableCell>
                        <TableCell>{service.description}</TableCell>
                        <TableCell>{service.category}</TableCell>
                        <TableCell>
                          <Chip
                            label={service.status}
                            color={getStatusColor(service.status) as any}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{service.lastUpdated}</TableCell>
                        <TableCell>
                          <Tooltip title="Edit">
                            <IconButton
                              size="small"
                              onClick={() => handleOpenDialog(service)}
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDeleteService(service.id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        )}
      </Grid>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedService?.id ? 'Edit Service' : 'Add New Service'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Service Name"
                value={selectedService?.name || ''}
                onChange={(e) =>
                  setSelectedService((prev) =>
                    prev ? { ...prev, name: e.target.value } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={selectedService?.description || ''}
                onChange={(e) =>
                  setSelectedService((prev) =>
                    prev ? { ...prev, description: e.target.value } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Category"
                value={selectedService?.category || ''}
                onChange={(e) =>
                  setSelectedService((prev) =>
                    prev ? { ...prev, category: e.target.value } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={selectedService?.status || 'Active'}
                  onChange={(e) =>
                    setSelectedService((prev) =>
                      prev
                        ? {
                            ...prev,
                            status: e.target.value as Service['status'],
                          }
                        : null
                    )
                  }
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                  <MenuItem value="Maintenance">Maintenance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSaveService} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ServiceList; 