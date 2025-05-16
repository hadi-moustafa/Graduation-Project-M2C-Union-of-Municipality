import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format } from 'date-fns';

interface Municipality {
  _id: string;
  name: string;
}

interface Report {
  id: string;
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

const ReportGenerate: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('');
  const [reportType, setReportType] = useState<string>('financial');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [reportTitle, setReportTitle] = useState('');
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [loading, setLoading] = useState(false);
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
        if (data.length > 0) {
          setSelectedMunicipality(data[0]._id);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching municipalities');
      }
    };

    fetchMunicipalities();
  }, []);

  // Add API health check
  useEffect(() => {
    const checkApiHealth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/reports`);
        if (!response.ok) {
          console.error('API health check failed:', response.status);
          setError('Unable to connect to the server. Please make sure the backend is running.');
        }
      } catch (err) {
        console.error('API health check error:', err);
        setError('Unable to connect to the server. Please make sure the backend is running.');
      }
    };

    checkApiHealth();
  }, []);

  const handleGenerateReport = async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);

      // Get municipality name
      const municipality = municipalities.find(m => m._id === selectedMunicipality) || { name: 'Unknown Municipality' };

      // Generate report content based on type
      let content = '';
      switch (reportType) {
        case 'financial':
          content = `Financial Report for ${municipality.name}\nPeriod: ${startDate ? format(startDate, 'yyyy-MM-dd') : 'N/A'} to ${endDate ? format(endDate, 'yyyy-MM-dd') : 'N/A'}\n\n`;
          break;
        case 'progress':
          content = `Progress Report for ${municipality.name}\nPeriod: ${startDate ? format(startDate, 'yyyy-MM-dd') : 'N/A'} to ${endDate ? format(endDate, 'yyyy-MM-dd') : 'N/A'}\n\n`;
          break;
        case 'summary':
          content = `Summary Report for ${municipality.name}\nPeriod: ${startDate ? format(startDate, 'yyyy-MM-dd') : 'N/A'} to ${endDate ? format(endDate, 'yyyy-MM-dd') : 'N/A'}\n\n`;
          break;
      }

      const reportData = {
        title: reportTitle || 'Untitled Report',
        municipalityId: selectedMunicipality || '',
        municipalityName: municipality.name,
        startDate: startDate ? format(startDate, 'yyyy-MM-dd') : new Date().toISOString(),
        endDate: endDate ? format(endDate, 'yyyy-MM-dd') : new Date().toISOString(),
        type: reportType,
        content,
        createdAt: new Date().toISOString(),
      };

      console.log('Sending report data:', reportData);

      // Save report to database
      const response = await fetch(`${API_BASE_URL}/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(reportData),
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok) {
        throw new Error(data.message || data.details || 'Failed to save report');
      }

      setSuccess('Report generated and saved successfully!');
      setReportTitle('');
      setStartDate(null);
      setEndDate(null);
    } catch (err) {
      console.error('Error in handleGenerateReport:', err);
      setError(err instanceof Error ? err.message : 'An error occurred while generating the report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Generate Report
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

      <Paper sx={{ p: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Municipality</InputLabel>
              <Select
                value={selectedMunicipality}
                label="Municipality"
                onChange={(e) => setSelectedMunicipality(e.target.value)}
              >
                {municipalities.map((m) => (
                  <MenuItem key={m._id} value={m._id}>
                    {m.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Report Type</InputLabel>
              <Select
                value={reportType}
                label="Report Type"
                onChange={(e) => setReportType(e.target.value)}
              >
                <MenuItem value="financial">Financial Report</MenuItem>
                <MenuItem value="progress">Progress Report</MenuItem>
                <MenuItem value="summary">Summary Report</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Report Title"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => setStartDate(newValue)}
                sx={{ width: '100%' }}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={12} md={6}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="End Date"
                value={endDate}
                onChange={(newValue) => setEndDate(newValue)}
                sx={{ width: '100%' }}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                variant="contained"
                onClick={handleGenerateReport}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Generate Report'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ReportGenerate; 