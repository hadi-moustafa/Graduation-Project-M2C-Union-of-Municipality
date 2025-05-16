import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Fax as FaxIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

interface Municipality {
  _id: string;
  name: string;
  region: string;
}

interface Contact {
  _id: string;
  municipalityId: string;
  municipalityName: string;
  email: string;
  phoneNumber: string;
  fax: string;
  governorPhone: string;
  createdAt: string;
  updatedAt: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
}));

const ContactList = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [formData, setFormData] = useState({
    municipalityId: '',
    email: '',
    phoneNumber: '',
    fax: '',
    governorPhone: '',
  });

  useEffect(() => {
    fetchContacts();
    fetchMunicipalities();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/contacts`);
      if (!response.ok) {
        throw new Error('Failed to fetch contacts');
      }
      const data = await response.json();
      setContacts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching contacts');
    } finally {
      setLoading(false);
    }
  };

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
    }
  };

  const handleOpenDialog = (contact?: Contact) => {
    if (contact) {
      setEditingContact(contact);
      setFormData({
        municipalityId: contact.municipalityId,
        email: contact.email,
        phoneNumber: contact.phoneNumber,
        fax: contact.fax || '',
        governorPhone: contact.governorPhone || '',
      });
    } else {
      setEditingContact(null);
      setFormData({
        municipalityId: '',
        email: '',
        phoneNumber: '',
        fax: '',
        governorPhone: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingContact(null);
    setFormData({
      municipalityId: '',
      email: '',
      phoneNumber: '',
      fax: '',
      governorPhone: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const selectedMunicipality = municipalities.find(m => m._id === formData.municipalityId);
      if (!selectedMunicipality) {
        throw new Error('Municipality not found');
      }

      const contactData = {
        ...formData,
        municipalityName: selectedMunicipality.name,
      };

      const url = editingContact
        ? `${API_BASE_URL}/contacts/${editingContact._id}`
        : `${API_BASE_URL}/contacts`;
      
      const method = editingContact ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${editingContact ? 'update' : 'create'} contact`);
      }

      await fetchContacts();
      handleCloseDialog();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (contactId: string) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/contacts/${contactId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete contact');
      }

      await fetchContacts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while deleting contact');
    } finally {
      setLoading(false);
    }
  };

  if (loading && contacts.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Contact Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Add New Contact
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <StyledPaper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Municipality</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Fax</TableCell>
                <TableCell>Governor Phone</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {contacts.map((contact) => (
                <TableRow key={contact._id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={contact.municipalityName}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EmailIcon fontSize="small" color="action" />
                      {contact.email}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PhoneIcon fontSize="small" color="action" />
                      {contact.phoneNumber}
                    </Box>
                  </TableCell>
                  <TableCell>
                    {contact.fax && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <FaxIcon fontSize="small" color="action" />
                        {contact.fax}
                      </Box>
                    )}
                  </TableCell>
                  <TableCell>
                    {contact.governorPhone && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PhoneIcon fontSize="small" color="action" />
                        {contact.governorPhone}
                      </Box>
                    )}
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleOpenDialog(contact)}
                      size="small"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(contact._id)}
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </StyledPaper>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {editingContact ? 'Edit Contact' : 'Add New Contact'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              select
              fullWidth
              label="Municipality"
              value={formData.municipalityId}
              onChange={(e) => setFormData({ ...formData, municipalityId: e.target.value })}
              required
              sx={{ mb: 2 }}
              disabled={!!editingContact}
            >
              {municipalities.map((municipality) => (
                <MenuItem key={municipality._id} value={municipality._id}>
                  {municipality.name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Phone Number"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              required
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Fax"
              value={formData.fax}
              onChange={(e) => setFormData({ ...formData, fax: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Governor Phone"
              value={formData.governorPhone}
              onChange={(e) => setFormData({ ...formData, governorPhone: e.target.value })}
              sx={{ mb: 2 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : (editingContact ? 'Update' : 'Create')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default ContactList; 