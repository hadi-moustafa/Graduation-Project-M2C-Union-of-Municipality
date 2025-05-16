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
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Alert,
  SelectChangeEvent,
} from '@mui/material';
import { Visibility as VisibilityIcon } from '@mui/icons-material';

interface Municipality {
  _id: string;
  name: string;
}

interface Report {
  _id: string;
  title: string;
  municipalityId: string;
  municipalityName: string;
  startDate: string;
  endDate: string;
  type: 'financial' | 'progress' | 'summary';
  content: string;
  createdAt: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const typeColors = {
  financial: '#2196F3',
  progress: '#4CAF50',
  summary: '#FF9800',
};

const ReportList: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Fetch municipalities and reports
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch municipalities
        const municipalitiesResponse = await fetch(`${API_BASE_URL}/municipalities`);
        if (!municipalitiesResponse.ok) {
          throw new Error('Failed to fetch municipalities');
        }
        const municipalitiesData = await municipalitiesResponse.json();
        setMunicipalities(municipalitiesData);

        // Fetch reports
        const reportsResponse = await fetch(`${API_BASE_URL}/reports`);
        if (!reportsResponse.ok) {
          throw new Error('Failed to fetch reports');
        }
        const reportsData = await reportsResponse.json();
        setReports(reportsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleMunicipalityChange = (event: SelectChangeEvent<string>) => {
    setSelectedMunicipality(event.target.value);
  };

  const handleTypeChange = (event: SelectChangeEvent<string>) => {
    setSelectedType(event.target.value);
  };

  const handleViewReport = (report: Report) => {
    setSelectedReport(report);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedReport(null);
  };

  const filteredReports = reports.filter(report => {
    const municipalityMatch = selectedMunicipality === 'all' || report.municipalityId === selectedMunicipality;
    const typeMatch = selectedType === 'all' || report.type === selectedType;
    return municipalityMatch && typeMatch;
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
        Generated Reports
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Municipality</InputLabel>
          <Select
            value={selectedMunicipality}
            label="Municipality"
            onChange={handleMunicipalityChange}
          >
            <MenuItem value="all">All Municipalities</MenuItem>
            {municipalities.map((m) => (
              <MenuItem key={m._id} value={m._id}>
                {m.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Report Type</InputLabel>
          <Select
            value={selectedType}
            label="Report Type"
            onChange={handleTypeChange}
          >
            <MenuItem value="all">All Types</MenuItem>
            <MenuItem value="financial">Financial</MenuItem>
            <MenuItem value="progress">Progress</MenuItem>
            <MenuItem value="summary">Summary</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Municipality</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Period</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredReports.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No reports found
                </TableCell>
              </TableRow>
            ) : (
              filteredReports.map((report) => (
                <TableRow key={report._id}>
                  <TableCell>{report.title}</TableCell>
                  <TableCell>{report.municipalityName}</TableCell>
                  <TableCell>
                    <Chip
                      label={report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                      sx={{
                        backgroundColor: typeColors[report.type],
                        color: 'white',
                      }}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {new Date(report.startDate).toLocaleDateString()} - {new Date(report.endDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {new Date(report.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <IconButton
                      onClick={() => handleViewReport(report)}
                      color="primary"
                      size="small"
                    >
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Report View Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        {selectedReport && (
          <>
            <DialogTitle>
              {selectedReport.title}
              <Chip
                label={selectedReport.type.charAt(0).toUpperCase() + selectedReport.type.slice(1)}
                sx={{
                  backgroundColor: typeColors[selectedReport.type],
                  color: 'white',
                  ml: 2,
                }}
                size="small"
              />
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Municipality: {selectedReport.municipalityName}
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  Period: {new Date(selectedReport.startDate).toLocaleDateString()} - {new Date(selectedReport.endDate).toLocaleDateString()}
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  Created: {new Date(selectedReport.createdAt).toLocaleDateString()}
                </Typography>
              </Box>
              <Typography
                variant="body1"
                component="pre"
                sx={{
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'inherit',
                  backgroundColor: '#f5f5f5',
                  p: 2,
                  borderRadius: 1,
                }}
              >
                {selectedReport.content}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default ReportList; 