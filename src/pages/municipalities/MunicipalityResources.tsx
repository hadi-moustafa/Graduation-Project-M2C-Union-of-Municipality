import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Grid,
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
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';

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
}

interface Resource {
  _id: string;
  name: string;
  type: string;
  quantity: number;
  municipality: string;
  status: 'Available' | 'In Use' | 'Maintenance';
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const API_BASE_URL = 'http://localhost:5000/api';

const MunicipalityResources: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('');
  const [openDialog, setOpenDialog] = useState(false);
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newResource, setNewResource] = useState<Partial<Resource>>({
    name: '',
    type: 'Budget',
    quantity: 0,
    status: 'Available',
    description: '',
  });

  useEffect(() => {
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

    fetchMunicipalities();
  }, []);

  useEffect(() => {
    const fetchResources = async () => {
      if (!selectedMunicipality) return;

      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_BASE_URL}/municipalities/${selectedMunicipality}/resources`);
        if (!response.ok) {
          throw new Error('Failed to fetch resources');
        }
        const data = await response.json();
        setResources(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching resources');
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, [selectedMunicipality]);

  const handleMunicipalityChange = (event: any) => {
    setSelectedMunicipality(event.target.value);
  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setNewResource({
      name: '',
      type: 'Budget',
      quantity: 0,
      status: 'Available',
      description: '',
    });
  };

  const handleSaveResource = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/municipalities/${selectedMunicipality}/resources`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newResource,
          municipality: selectedMunicipality,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save resource');
      }

      const data = await response.json();
      setResources(prev => [...prev, data]);
      handleCloseDialog();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while saving the resource');
    } finally {
      setLoading(false);
    }
  };

  const getResourceDistributionData = () => {
    const distribution = resources.reduce((acc, resource) => {
      acc[resource.type] = (acc[resource.type] || 0) + resource.quantity;
      return acc;
    }, {} as { [key: string]: number });

    return Object.entries(distribution).map(([type, quantity]) => ({
      name: type,
      value: quantity,
    }));
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  if (loading && !selectedMunicipality) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Resource Distribution
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth>
            <InputLabel>Select Municipality</InputLabel>
            <Select
              value={selectedMunicipality}
              onChange={handleMunicipalityChange}
              label="Select Municipality"
            >
              {municipalities.map((municipality) => (
                <MenuItem key={municipality._id} value={municipality._id}>
                  {municipality.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleOpenDialog}
              disabled={!selectedMunicipality}
            >
              Allocate New Resource
            </Button>
          </Box>
        </Grid>

        {selectedMunicipality && (
          <>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Resource Distribution
                </Typography>
                <Box sx={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={getResourceDistributionData()}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                      >
                        {getResourceDistributionData().map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Budget Overview
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body1">
                    Total Budget: ${municipalities.find(m => m._id === selectedMunicipality)?.budget.toLocaleString()}
                  </Typography>
                  <Typography variant="body1">
                    Allocated Budget: ${resources
                      .filter(r => r.type === 'Budget')
                      .reduce((sum, r) => sum + r.quantity, 0)
                      .toLocaleString()}
                  </Typography>
                  <Typography variant="body1">
                    Remaining Budget: ${(
                      (municipalities.find(m => m._id === selectedMunicipality)?.budget || 0) -
                      resources
                        .filter(r => r.type === 'Budget')
                        .reduce((sum, r) => sum + r.quantity, 0)
                    ).toLocaleString()}
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Resource List
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Quantity</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Description</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {resources.map((resource) => (
                        <TableRow key={resource._id}>
                          <TableCell>{resource.name}</TableCell>
                          <TableCell>{resource.type}</TableCell>
                          <TableCell>{resource.quantity.toLocaleString()}</TableCell>
                          <TableCell>{resource.status}</TableCell>
                          <TableCell>{resource.description}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </>
        )}
      </Grid>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Allocate New Resource</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Resource Name"
              value={newResource.name}
              onChange={(e) => setNewResource({ ...newResource, name: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Quantity"
              type="number"
              value={newResource.quantity}
              onChange={(e) => setNewResource({ ...newResource, quantity: Number(e.target.value) })}
              sx={{ mb: 2 }}
            />
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Type</InputLabel>
              <Select
                value={newResource.type}
                label="Type"
                onChange={(e) => setNewResource({ ...newResource, type: e.target.value })}
              >
                <MenuItem value="Budget">Budget</MenuItem>
                <MenuItem value="Equipment">Equipment</MenuItem>
                <MenuItem value="Personnel">Personnel</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={newResource.status}
                label="Status"
                onChange={(e) => setNewResource({ ...newResource, status: e.target.value as Resource['status'] })}
              >
                <MenuItem value="Available">Available</MenuItem>
                <MenuItem value="In Use">In Use</MenuItem>
                <MenuItem value="Maintenance">Maintenance</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Description"
              value={newResource.description || ''}
              onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSaveResource} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MunicipalityResources; 