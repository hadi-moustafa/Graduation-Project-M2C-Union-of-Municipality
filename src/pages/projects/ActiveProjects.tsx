import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  CircularProgress,
  Alert,
} from '@mui/material';
import { styled } from '@mui/material/styles';

interface Municipality {
  _id: string;
  name: string;
}

interface Project {
  id: string;
  name: string;
  municipality: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'planned' | 'ongoing' | 'completed' | 'canceled';
  budget: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const StatusChip = styled(Chip)(({ theme }) => ({
  '&.planned': {
    backgroundColor: theme.palette.info.light,
    color: theme.palette.info.contrastText,
  },
  '&.ongoing': {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
  },
  '&.completed': {
    backgroundColor: theme.palette.success.light,
    color: theme.palette.success.contrastText,
  },
  '&.canceled': {
    backgroundColor: theme.palette.error.light,
    color: theme.palette.error.contrastText,
  },
}));

const ActiveProjects: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);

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

  const handleMunicipalityChange = (event: SelectChangeEvent) => {
    setSelectedMunicipality(event.target.value);
  };

  const handleStatusChange = (event: SelectChangeEvent) => {
    setSelectedStatus(event.target.value);
  };

  const filteredProjects = projects.filter(project => {
    const municipalityMatch = selectedMunicipality === 'all' || project.municipality === selectedMunicipality;
    const statusMatch = selectedStatus === 'all' || project.status === selectedStatus;
    return municipalityMatch && statusMatch;
  });

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Active Projects
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      <Box sx={{ mb: 4, display: 'flex', gap: 2 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Municipality</InputLabel>
          <Select
            value={selectedMunicipality}
            label="Municipality"
            onChange={handleMunicipalityChange}
          >
            <MenuItem value="all">All Municipalities</MenuItem>
            {municipalities.map((municipality) => (
              <MenuItem key={municipality._id} value={municipality._id}>
                {municipality.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={selectedStatus}
            label="Status"
            onChange={handleStatusChange}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="planned">Planned</MenuItem>
            <MenuItem value="ongoing">Ongoing</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="canceled">Canceled</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Project Name</TableCell>
              <TableCell>Municipality</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>End Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Budget</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredProjects.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No projects found
                </TableCell>
              </TableRow>
            ) : (
              filteredProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>{project.name}</TableCell>
                  <TableCell>{project.municipality}</TableCell>
                  <TableCell>{project.description}</TableCell>
                  <TableCell>{new Date(project.startDate).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(project.endDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <StatusChip
                      label={project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                      className={project.status}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{project.budget}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default ActiveProjects; 