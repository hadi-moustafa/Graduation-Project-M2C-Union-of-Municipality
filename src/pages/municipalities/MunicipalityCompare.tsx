import { useState } from 'react';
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

// Mock data for municipalities
const municipalities = [
  { id: 1, name: 'Cairo', governorate: 'Cairo' },
  { id: 2, name: 'Alexandria', governorate: 'Alexandria' },
  { id: 3, name: 'Giza', governorate: 'Giza' },
  { id: 4, name: 'Shubra El Kheima', governorate: 'Qalyubia' },
  { id: 5, name: 'Port Said', governorate: 'Port Said' },
];

const comparisonTypes = [
  { value: 'population', label: 'Population' },
  { value: 'area', label: 'Area' },
  { value: 'budget', label: 'Budget' },
  { value: 'projects', label: 'Projects' },
  { value: 'complaints', label: 'Complaints' },
  { value: 'services', label: 'Services' },
];

const MunicipalityCompare = () => {
  const navigate = useNavigate();
  const [selectedMunicipalities, setSelectedMunicipalities] = useState<number[]>([]);
  const [comparisonType, setComparisonType] = useState('population');

  const handleMunicipalityChange = (event: any) => {
    const value = event.target.value;
    setSelectedMunicipalities(
      typeof value === 'string' ? value.split(',').map(Number) : value,
    );
  };

  const handleComparisonTypeChange = (event: any) => {
    setComparisonType(event.target.value);
  };

  // Mock data for comparison
  const generateComparisonData = () => {
    return selectedMunicipalities.map((id) => {
      const municipality = municipalities.find((m) => m.id === id);
      return {
        name: municipality?.name,
        value: Math.floor(Math.random() * 1000000),
      };
    });
  };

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
                  <MenuItem key={municipality.id} value={municipality.id}>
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
                <BarChart data={generateComparisonData()}>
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
                const municipality = municipalities.find((m) => m.id === id);
                return (
                  <Grid item xs={12} md={6} key={id}>
                    <ComparisonCard>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          {municipality?.name}
                        </Typography>
                        <Typography color="text.secondary" gutterBottom>
                          {municipality?.governorate}
                        </Typography>
                        <Typography variant="h4" color="primary" sx={{ mt: 2 }}>
                          {Math.floor(Math.random() * 1000000).toLocaleString()}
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