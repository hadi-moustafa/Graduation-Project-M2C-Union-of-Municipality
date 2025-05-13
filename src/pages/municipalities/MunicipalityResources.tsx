import React, { useState } from 'react';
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
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';

interface Resource {
  id: number;
  name: string;
  amount: number;
  type: 'Budget' | 'Equipment' | 'Personnel' | 'Other';
  status: 'Allocated' | 'Pending' | 'Distributed';
  municipalityId: number;
}

interface Municipality {
  id: number;
  name: string;
  totalBudget: number;
  allocatedBudget: number;
}

const MunicipalityResources: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<number | ''>('');
  const [openDialog, setOpenDialog] = useState(false);
  const [newResource, setNewResource] = useState<Partial<Resource>>({
    name: '',
    amount: 0,
    type: 'Budget',
    status: 'Pending',
  });

  // Mock data - replace with API calls later
  const municipalities: Municipality[] = [
    {
      id: 1,
      name: 'Beirut',
      totalBudget: 5000000,
      allocatedBudget: 3000000,
    },
    {
      id: 2,
      name: 'Tripoli',
      totalBudget: 3500000,
      allocatedBudget: 2000000,
    },
  ];

  const resources: Resource[] = [
    {
      id: 1,
      name: 'Infrastructure Development',
      amount: 1000000,
      type: 'Budget',
      status: 'Allocated',
      municipalityId: 1,
    },
    {
      id: 2,
      name: 'Emergency Vehicles',
      amount: 500000,
      type: 'Equipment',
      status: 'Distributed',
      municipalityId: 1,
    },
    // Add more mock data as needed
  ];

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
      amount: 0,
      type: 'Budget',
      status: 'Pending',
    });
  };

  const handleSaveResource = () => {
    // Implement save functionality
    console.log('Save resource:', newResource);
    handleCloseDialog();
  };

  const getMunicipalityResources = () => {
    if (!selectedMunicipality) return [];
    return resources.filter((r) => r.municipalityId === selectedMunicipality);
  };

  const getResourceDistributionData = () => {
    const municipalityResources = getMunicipalityResources();
    const distribution = municipalityResources.reduce((acc, resource) => {
      acc[resource.type] = (acc[resource.type] || 0) + resource.amount;
      return acc;
    }, {} as { [key: string]: number });

    return Object.entries(distribution).map(([type, amount]) => ({
      name: type,
      value: amount,
    }));
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Resource Distribution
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
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleOpenDialog}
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
                    Total Budget: $
                    {municipalities
                      .find((m) => m.id === selectedMunicipality)
                      ?.totalBudget.toLocaleString()}
                  </Typography>
                  <Typography variant="body1">
                    Allocated Budget: $
                    {municipalities
                      .find((m) => m.id === selectedMunicipality)
                      ?.allocatedBudget.toLocaleString()}
                  </Typography>
                  <Typography variant="body1">
                    Remaining Budget: $
                    {(
                      (municipalities.find((m) => m.id === selectedMunicipality)
                        ?.totalBudget || 0) -
                      (municipalities.find((m) => m.id === selectedMunicipality)
                        ?.allocatedBudget || 0)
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
                        <TableCell>Amount</TableCell>
                        <TableCell>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {getMunicipalityResources().map((resource) => (
                        <TableRow key={resource.id}>
                          <TableCell>{resource.name}</TableCell>
                          <TableCell>{resource.type}</TableCell>
                          <TableCell>${resource.amount.toLocaleString()}</TableCell>
                          <TableCell>{resource.status}</TableCell>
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

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Allocate New Resource</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Resource Name"
                value={newResource.name}
                onChange={(e) =>
                  setNewResource((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                value={newResource.amount}
                onChange={(e) =>
                  setNewResource((prev) => ({
                    ...prev,
                    amount: Number(e.target.value),
                  }))
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select
                  value={newResource.type}
                  onChange={(e) =>
                    setNewResource((prev) => ({
                      ...prev,
                      type: e.target.value as Resource['type'],
                    }))
                  }
                >
                  <MenuItem value="Budget">Budget</MenuItem>
                  <MenuItem value="Equipment">Equipment</MenuItem>
                  <MenuItem value="Personnel">Personnel</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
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