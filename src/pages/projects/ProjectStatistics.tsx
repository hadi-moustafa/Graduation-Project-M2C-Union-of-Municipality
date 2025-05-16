import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

interface Municipality {
  _id: string;
  name: string;
}

interface Project {
  id: string;
  name: string;
  status: 'planned' | 'ongoing' | 'completed' | 'canceled';
  progress: number;
  startDate: string;
  endDate: string;
  lastUpdated: string;
  municipalityId: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const statusColors = {
  planned: '#90CAF9',
  ongoing: '#64B5F6',
  completed: '#81C784',
  canceled: '#E57373',
};

const ProjectStatistics: React.FC = () => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('');
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      } finally {
        setLoading(false);
      }
    };

    fetchMunicipalities();
  }, []);

  // Fetch projects when municipality changes
  useEffect(() => {
    const fetchProjects = async () => {
      if (!selectedMunicipality) return;

      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/projects?municipalityId=${selectedMunicipality}`);
        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }
        const data = await response.json();
        setProjects(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [selectedMunicipality]);

  // Calculate statistics for the selected municipality
  const statusCounts = {
    planned: projects.filter(p => p.status === 'planned').length,
    ongoing: projects.filter(p => p.status === 'ongoing').length,
    completed: projects.filter(p => p.status === 'completed').length,
    canceled: projects.filter(p => p.status === 'canceled').length,
  };

  // Pie chart for project status distribution
  const statusData = {
    labels: ['Planned', 'Ongoing', 'Completed', 'Canceled'],
    datasets: [
      {
        data: [statusCounts.planned, statusCounts.ongoing, statusCounts.completed, statusCounts.canceled],
        backgroundColor: [statusColors.planned, statusColors.ongoing, statusColors.completed, statusColors.canceled],
      },
    ],
  };

  // Bar chart for project progress
  const progressData = {
    labels: projects.map(p => p.name),
    datasets: [
      {
        label: 'Project Progress (%)',
        data: projects.map(p => p.progress),
        backgroundColor: '#64B5F6',
      },
    ],
  };

  // Timeline for recent updates (last 3 by date)
  const recentUpdates = [...projects]
    .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    .slice(0, 3);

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
        Project Statistics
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
            onChange={(e) => setSelectedMunicipality(e.target.value)}
          >
            {municipalities.map((m) => (
              <MenuItem key={m._id} value={m._id}>{m.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Grid container spacing={3}>
        {/* Status Distribution */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Project Status Distribution
              </Typography>
              <Box sx={{ height: 300 }}>
                <Pie data={statusData} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Project Progress */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Project Progress
              </Typography>
              <Box sx={{ height: 300 }}>
                <Bar 
                  data={progressData}
                  options={{
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                          display: true,
                          text: 'Progress (%)'
                        }
                      }
                    }
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Updates Timeline */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Project Updates
              </Typography>
              <Timeline>
                {recentUpdates.map((update, index) => (
                  <TimelineItem key={update.id}>
                    <TimelineSeparator>
                      <TimelineDot sx={{ bgcolor: statusColors[update.status] }} />
                      {index < recentUpdates.length - 1 && <TimelineConnector />}
                    </TimelineSeparator>
                    <TimelineContent>
                      <Typography variant="subtitle2">
                        {new Date(update.lastUpdated).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2">
                        {update.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color={statusColors[update.status]}
                      >
                        {update.status.charAt(0).toUpperCase() + update.status.slice(1)}
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                ))}
              </Timeline>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProjectStatistics; 