import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Grid,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Breadcrumbs,
  Link,
  Card,
  CardContent,
  Divider,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(1),
  boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
}));

const ComparisonCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: theme.spacing(1),
  boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
}));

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

const comparisonTypes = [
  { value: 'population', label: 'Population' },
  { value: 'area', label: 'Area (km²)' },
  { value: 'budget', label: 'Budget ($)' },
  { value: 'projects', label: 'Projects' },
  { value: 'complaints', label: 'Complaints' },
  { value: 'services', label: 'Services' },
];

const API_BASE_URL = 'http://localhost:5000/api';

const MunicipalityCompare = () => {
  const navigate = useNavigate();
  const [selectedMunicipalities, setSelectedMunicipalities] = useState<string[]>([]);
  const [comparisonType, setComparisonType] = useState('population');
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
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching municipalities');
      } finally {
        setLoading(false);
      }
    };

    fetchMunicipalities();
  }, []);

  const handleMunicipalityChange = (event: any) => {
    const value = event.target.value;
    setSelectedMunicipalities(
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  const handleComparisonTypeChange = (event: any) => {
    setComparisonType(event.target.value);
  };

  const getComparisonData = () => {
    return selectedMunicipalities.map((id) => {
      const municipality = municipalities.find((m) => m._id === id);
      if (!municipality) return null;

      let value: number;
      switch (comparisonType) {
        case 'population':
          value = municipality.population;
          break;
        case 'area':
          value = municipality.area;
          break;
        case 'budget':
          value = municipality.budget;
          break;
        case 'projects':
          value = municipality.projects;
          break;
        case 'complaints':
          value = municipality.complaints;
          break;
        case 'services':
          value = municipality.services;
          break;
        default:
          value = 0;
      }

      return {
        name: municipality.name,
        value: value,
      };
    }).filter(Boolean);
  };

  if (loading) {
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
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate('/municipalities')}
          sx={{ textDecoration: 'none' }}
        >
          Municipalities
        </Link>
        <Typography color="text.primary">Compare Municipalities</Typography>
      </Breadcrumbs>

      <Typography variant="h4" gutterBottom>
        Compare Municipalities
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <StyledPaper>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Select Municipalities</InputLabel>
              <Select
                multiple
                value={selectedMunicipalities}
                onChange={handleMunicipalityChange}
                label="Select Municipalities"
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
            <FormControl fullWidth>
              <InputLabel>Comparison Type</InputLabel>
              <Select
                value={comparisonType}
                onChange={handleComparisonTypeChange}
                label="Comparison Type"
              >
                {comparisonTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {selectedMunicipalities.length > 0 && (
          <>
            <Box sx={{ mt: 4, height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getComparisonData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="value"
                    fill="#003366"
                    name={comparisonTypes.find((t) => t.value === comparisonType)?.label}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Grid container spacing={3}>
              {selectedMunicipalities.map((id) => {
                const municipality = municipalities.find((m) => m._id === id);
                if (!municipality) return null;

                let value: number;
                switch (comparisonType) {
                  case 'population':
                    value = municipality.population;
                    break;
                  case 'area':
                    value = municipality.area;
                    break;
                  case 'budget':
                    value = municipality.budget;
                    break;
                  case 'projects':
                    value = municipality.projects;
                    break;
                  case 'complaints':
                    value = municipality.complaints;
                    break;
                  case 'services':
                    value = municipality.services;
                    break;
                  default:
                    value = 0;
                }

                return (
                  <Grid item xs={12} md={6} key={id}>
                    <ComparisonCard>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          {municipality.name}
                        </Typography>
                        <Typography color="text.secondary" gutterBottom>
                          {municipality.governorate}
                        </Typography>
                        <Typography variant="h4" color="primary" sx={{ mt: 2 }}>
                          {value.toLocaleString()}
                        </Typography>
                        <Typography color="text.secondary">
                          {comparisonTypes.find((t) => t.value === comparisonType)?.label}
                        </Typography>
                      </CardContent>
                    </ComparisonCard>
                  </Grid>
                );
              })}
            </Grid>
          </>
        )}
      </StyledPaper>
    </Container>
  );
};

export default MunicipalityCompare; 