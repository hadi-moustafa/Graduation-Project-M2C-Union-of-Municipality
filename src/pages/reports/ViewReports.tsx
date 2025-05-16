import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
  SelectChangeEvent,
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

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

const ViewReports: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form state for editing
  const [editedTitle, setEditedTitle] = useState('');
  const [editedContent, setEditedContent] = useState('');
  const [editedType, setEditedType] = useState<'financial' | 'progress' | 'summary'>('summary');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/reports`);
      if (!response.ok) {
        throw new Error('Failed to fetch reports');
      }
      const data = await response.json();
      setReports(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching reports');
    } finally {
      setLoading(false);
    }
  };

  const handleViewReport = (report: Report) => {
    setSelectedReport(report);
    setDialogOpen(true);
    setEditMode(false);
  };

  const handleEditReport = (report: Report) => {
    setSelectedReport(report);
    setEditedTitle(report.title);
    setEditedContent(report.content);
    setEditedType(report.type);
    setDialogOpen(true);
    setEditMode(true);
  };

  const handleDeleteReport = async (reportId: string) => {
    if (!window.confirm('Are you sure you want to delete this report?')) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/reports/${reportId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete report');
      }

      setSuccess('Report deleted successfully');
      setReports(reports.filter(report => report._id !== reportId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while deleting the report');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEdit = async () => {
    if (!selectedReport) return;

    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/reports/${selectedReport._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: editedTitle,
          content: editedContent,
          type: editedType,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update report');
      }

      const updatedReport = await response.json();
      setReports(reports.map(report => 
        report._id === selectedReport._id ? updatedReport : report
      ));
      setSuccess('Report updated successfully');
      setDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while updating the report');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedReport(null);
    setEditMode(false);
  };

  if (loading && reports.length === 0) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        View Reports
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

      <List>
        {reports.length === 0 ? (
          <Typography variant="body1" color="text.secondary" align="center">
            No reports found
          </Typography>
        ) : (
          reports.map((report) => (
            <Card key={report._id} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6">{report.title}</Typography>
                  <Box>
                    <IconButton onClick={() => handleEditReport(report)} color="primary">
                      <EditIcon />
                    </IconButton>
                    <IconButton onClick={() => handleDeleteReport(report._id)} color="error">
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Municipality: {report.municipalityName}
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  Type: {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  Created: {new Date(report.createdAt).toLocaleDateString()}
                </Typography>
                <Button
                  variant="outlined"
                  onClick={() => handleViewReport(report)}
                  sx={{ mt: 1 }}
                >
                  View Report
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </List>

      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        {selectedReport && (
          <>
            <DialogTitle>
              {editMode ? 'Edit Report' : selectedReport.title}
            </DialogTitle>
            <DialogContent>
              {editMode ? (
                <Box sx={{ mt: 2 }}>
                  <TextField
                    fullWidth
                    label="Title"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    sx={{ mb: 2 }}
                  />
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Report Type</InputLabel>
                    <Select
                      value={editedType}
                      label="Report Type"
                      onChange={(e: SelectChangeEvent) => setEditedType(e.target.value as 'financial' | 'progress' | 'summary')}
                    >
                      <MenuItem value="financial">Financial</MenuItem>
                      <MenuItem value="progress">Progress</MenuItem>
                      <MenuItem value="summary">Summary</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    fullWidth
                    label="Content"
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    multiline
                    rows={10}
                  />
                </Box>
              ) : (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Municipality: {selectedReport.municipalityName}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary">
                    Type: {selectedReport.type.charAt(0).toUpperCase() + selectedReport.type.slice(1)}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary">
                    Created: {new Date(selectedReport.createdAt).toLocaleDateString()}
                  </Typography>
                  <Box
                    component="pre"
                    sx={{
                      mt: 2,
                      p: 2,
                      backgroundColor: '#f5f5f5',
                      borderRadius: 1,
                      whiteSpace: 'pre-wrap',
                      fontFamily: 'inherit',
                    }}
                  >
                    {selectedReport.content}
                  </Box>
                </Box>
              )}
            </DialogContent>
            <DialogActions>
              {editMode ? (
                <>
                  <Button onClick={handleCloseDialog}>Cancel</Button>
                  <Button
                    onClick={handleSaveEdit}
                    variant="contained"
                    color="primary"
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Save Changes'}
                  </Button>
                </>
              ) : (
                <Button onClick={handleCloseDialog}>Close</Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default ViewReports; 