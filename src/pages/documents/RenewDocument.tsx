import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';
import {
  Verified as VerifiedIcon,
  Warning as WarningIcon,
  Search as SearchIcon,
  Update as UpdateIcon,
} from '@mui/icons-material';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(2),
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
}));

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Mock data for demonstration
const mockDocuments = [
  {
    id: 'DOC001',
    title: 'Building Permit',
    type: 'Permit',
    expiryDate: '2024-06-15',
    status: 'active',
    department: 'Engineering',
  },
  {
    id: 'DOC002',
    title: 'Business License',
    type: 'License',
    expiryDate: '2024-05-14',
    status: 'expiring',
    department: 'Legal',
  },
  {
    id: 'DOC003',
    title: 'Property Certificate',
    type: 'Certificate',
    expiryDate: '2024-04-13',
    status: 'expired',
    department: 'Planning',
  },
];

const RenewDocument = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<any>(null);
  const [renewalPeriod, setRenewalPeriod] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search logic
  };

  const handleRenewalPeriodChange = (event: SelectChangeEvent) => {
    setRenewalPeriod(event.target.value);
  };

  const handleRenewClick = (doc: any) => {
    setSelectedDoc(doc);
    setOpenDialog(true);
  };

  const handleRenewConfirm = () => {
    // TODO: Implement renewal logic
    setOpenDialog(false);
    setSelectedDoc(null);
    setRenewalPeriod('');
  };

  const getStatusChip = (status: string) => {
    switch (status) {
      case 'active':
        return <Chip icon={<VerifiedIcon />} label="Active" color="success" />;
      case 'expiring':
        return <Chip icon={<WarningIcon />} label="Expiring Soon" color="warning" />;
      case 'expired':
        return <Chip label="Expired" color="error" />;
      default:
        return <Chip label={status} />;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <Typography variant="h3" gutterBottom align="center" sx={{ mb: 4 }}>
          Renew Documents
        </Typography>

        <StyledPaper sx={{ mb: 4 }}>
          <form onSubmit={handleSearch}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth
                  label="Search Documents"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter document ID, title, or type..."
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  startIcon={<SearchIcon />}
                  size="large"
                >
                  Search
                </Button>
              </Grid>
            </Grid>
          </form>
        </StyledPaper>

        <StyledPaper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Document ID</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Expiry Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockDocuments.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>{doc.id}</TableCell>
                    <TableCell>{doc.title}</TableCell>
                    <TableCell>{doc.type}</TableCell>
                    <TableCell>{doc.department}</TableCell>
                    <TableCell>{doc.expiryDate}</TableCell>
                    <TableCell>{getStatusChip(doc.status)}</TableCell>
                    <TableCell>
                      <Tooltip title="Renew Document">
                        <IconButton 
                          color="primary"
                          onClick={() => handleRenewClick(doc)}
                        >
                          <UpdateIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </StyledPaper>

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
          <DialogTitle>Renew Document</DialogTitle>
          <DialogContent>
            {selectedDoc && (
              <Box sx={{ pt: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Document: {selectedDoc.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Current Expiry: {selectedDoc.expiryDate}
                </Typography>
                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel>Renewal Period</InputLabel>
                  <Select
                    value={renewalPeriod}
                    label="Renewal Period"
                    onChange={handleRenewalPeriodChange}
                  >
                    <MenuItem value="6">6 Months</MenuItem>
                    <MenuItem value="12">1 Year</MenuItem>
                    <MenuItem value="24">2 Years</MenuItem>
                    <MenuItem value="36">3 Years</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button 
              onClick={handleRenewConfirm}
              variant="contained"
              disabled={!renewalPeriod}
            >
              Confirm Renewal
            </Button>
          </DialogActions>
        </Dialog>
      </motion.div>
    </Container>
  );
};

export default RenewDocument; 