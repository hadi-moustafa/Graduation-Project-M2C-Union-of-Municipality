import React, { useState } from 'react';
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
  IconButton,
  InputAdornment,
  Chip,
  Stack,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon, Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface Municipality {
  id: number;
  name: string;
  governor: string;
  population: number;
  area: number;
  budget: number;
  status: 'Active' | 'Inactive';
  projects: number;
  complaints: number;
  services: number;
}

const MunicipalityList: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedMunicipality, setSelectedMunicipality] = useState<Municipality | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const navigate = useNavigate();

  // Mock data - replace with API calls later
  const [municipalities] = useState<Municipality[]>([
    {
      id: 1,
      name: 'Beirut',
      governor: 'Marwan Abboud',
      population: 433000,
      area: 19.8,
      budget: 5000000,
      status: 'Active',
      projects: 15,
      complaints: 120,
      services: 25,
    },
    {
      id: 2,
      name: 'Tripoli',
      governor: 'Ahmed Qamareddine',
      population: 350000,
      area: 27.3,
      budget: 3500000,
      status: 'Active',
      projects: 12,
      complaints: 95,
      services: 20,
    },
    // Add more mock data as needed
  ]);

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Name', width: 130 },
    { field: 'governor', headerName: 'Governor', width: 130 },
    { field: 'population', headerName: 'Population', width: 130, type: 'number' },
    { field: 'area', headerName: 'Area (km²)', width: 130, type: 'number' },
    { field: 'budget', headerName: 'Budget ($)', width: 130, type: 'number' },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'Active' ? 'success' : 'error'}
          size="small"
        />
      ),
    },
    { field: 'projects', headerName: 'Projects', width: 130, type: 'number' },
    { field: 'complaints', headerName: 'Complaints', width: 130, type: 'number' },
    { field: 'services', headerName: 'Services', width: 130, type: 'number' },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <Box>
          <IconButton
            color="primary"
            onClick={() => handleEdit(params.row)}
            size="small"
          >
            <EditIcon />
          </IconButton>
          <IconButton
            color="error"
            onClick={() => handleDelete(params.row.id)}
            size="small"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  const handleEdit = (municipality: Municipality) => {
    setSelectedMunicipality(municipality);
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setDeleteDialogOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedMunicipality(null);
  };

  const handleSave = () => {
    // Implement save functionality
    console.log('Save municipality:', selectedMunicipality);
    handleClose();
  };

  const handleDeleteConfirm = () => {
    // Implement delete functionality
    console.log('Delete municipality:', selectedMunicipality?.id);
    setDeleteDialogOpen(false);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Municipalities</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => navigate('/municipalities/add')}
        >
          Add Municipality
        </Button>
      </Box>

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

      <Grid container spacing={3}>
        {municipalities.map((municipality) => (
          <Grid item xs={12} md={6} lg={4} key={municipality.id}>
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
                  onClick={() => navigate(`/municipalities/edit/${municipality.id}`)}
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={() => handleDelete(municipality.id)}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedMunicipality ? 'Edit Municipality' : 'Add New Municipality'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Name"
                value={selectedMunicipality?.name || ''}
                onChange={(e) =>
                  setSelectedMunicipality((prev) =>
                    prev ? { ...prev, name: e.target.value } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Governor"
                value={selectedMunicipality?.governor || ''}
                onChange={(e) =>
                  setSelectedMunicipality((prev) =>
                    prev ? { ...prev, governor: e.target.value } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Population"
                type="number"
                value={selectedMunicipality?.population || ''}
                onChange={(e) =>
                  setSelectedMunicipality((prev) =>
                    prev ? { ...prev, population: Number(e.target.value) } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Area (km²)"
                type="number"
                value={selectedMunicipality?.area || ''}
                onChange={(e) =>
                  setSelectedMunicipality((prev) =>
                    prev ? { ...prev, area: Number(e.target.value) } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Budget ($)"
                type="number"
                value={selectedMunicipality?.budget || ''}
                onChange={(e) =>
                  setSelectedMunicipality((prev) =>
                    prev ? { ...prev, budget: Number(e.target.value) } : null
                  )
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Status"
                value={selectedMunicipality?.status || 'Active'}
                onChange={(e) =>
                  setSelectedMunicipality((prev) =>
                    prev ? { ...prev, status: e.target.value as 'Active' | 'Inactive' } : null
                  )
                }
                SelectProps={{
                  native: true,
                }}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Municipality</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this municipality? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MunicipalityList; 