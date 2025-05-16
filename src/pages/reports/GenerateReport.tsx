import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

interface Municipality {
  _id: string;
  name: string;
}

interface Report {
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

const GenerateReport: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('');
  const [report, setReport] = useState<string>('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        if (data.length > 0) {
          setSelectedMunicipality(data[0]._id);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching municipalities');
      } finally {
        setLoading(false);
      }
    };

    fetchMunicipalities();
  }, []);

  const handleMunicipalityChange = (event: SelectChangeEvent<string>) => {
    setSelectedMunicipality(event.target.value);
  };

  const handleGenerate = async () => {
    if (!selectedMunicipality) return;

    try {
      setLoading(true);
      setError(null);

      // Get municipality name
      const municipality = municipalities.find(m => m._id === selectedMunicipality);
      if (!municipality) {
        throw new Error('Municipality not found');
      }

      // Generate report content
      const content = `AI Report for ${municipality.name}:

Generated on: ${new Date().toLocaleDateString()}

This is an AI-generated report for ${municipality.name}. The report includes:
- Current status of ongoing projects
- Financial overview
- Key performance indicators
- Recommendations for improvement

Note: This is a placeholder report. In a production environment, this would be generated using real data and AI analysis.`;

      setReport(content);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while generating the report');
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!selectedMunicipality || !report) return;

    try {
      setLoading(true);
      setError(null);

      const municipality = municipalities.find(m => m._id === selectedMunicipality);
      if (!municipality) {
        throw new Error('Municipality not found');
      }

      // Save report to database
      const response = await fetch(`${API_BASE_URL}/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: `AI Report for ${municipality.name}`,
          municipalityId: selectedMunicipality,
          municipalityName: municipality.name,
          startDate: new Date().toISOString(),
          endDate: new Date().toISOString(),
          type: 'summary',
          content: report,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save report');
      }

      setShowSuccess(true);
      setReport('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while sending the report');
    } finally {
      setLoading(false);
    }
  };

  if (loading && municipalities.length === 0) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Generate AI Report
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ mb: 3, maxWidth: 300 }}>
        <FormControl fullWidth>
          <InputLabel>Select Municipality</InputLabel>
          <Select
            value={selectedMunicipality}
            label="Select Municipality"
            onChange={handleMunicipalityChange}
          >
            {municipalities.map((m) => (
              <MenuItem key={m._id} value={m._id}>
                {m.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Button
        variant="contained"
        color="primary"
        onClick={handleGenerate}
        disabled={!selectedMunicipality || loading}
        sx={{ mb: 3 }}
      >
        {loading ? <CircularProgress size={24} /> : 'Generate Report'}
      </Button>

      {report && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>AI Generated Report</Typography>
            <Box component="pre" sx={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{report}</Box>
            <Button 
              variant="outlined" 
              color="success" 
              onClick={handleSend} 
              sx={{ mt: 2 }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : 'Send Report to Municipality'}
            </Button>
          </CardContent>
        </Card>
      )}

      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setShowSuccess(false)} severity="success">
          Report sent successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default GenerateReport; 