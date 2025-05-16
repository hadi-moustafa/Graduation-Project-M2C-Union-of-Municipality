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
} from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';
import {
  Verified as VerifiedIcon,
  Warning as WarningIcon,
  Search as SearchIcon,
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
    status: 'pending',
    department: 'Engineering',
    date: '2024-03-15',
  },
  {
    id: 'DOC002',
    title: 'Business License',
    type: 'License',
    status: 'verified',
    department: 'Legal',
    date: '2024-03-14',
  },
  {
    id: 'DOC003',
    title: 'Property Certificate',
    type: 'Certificate',
    status: 'rejected',
    department: 'Planning',
    date: '2024-03-13',
  },
];

const VerifyDocument = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search logic
  };

  const getStatusChip = (status: string) => {
    switch (status) {
      case 'verified':
        return <Chip icon={<VerifiedIcon />} label="Verified" color="success" />;
      case 'pending':
        return <Chip icon={<WarningIcon />} label="Pending" color="warning" />;
      case 'rejected':
        return <Chip label="Rejected" color="error" />;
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
          Verify Documents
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
                  <TableCell>Date</TableCell>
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
                    <TableCell>{doc.date}</TableCell>
                    <TableCell>{getStatusChip(doc.status)}</TableCell>
                    <TableCell>
                      <Tooltip title="Verify Document">
                        <IconButton color="primary">
                          <VerifiedIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </StyledPaper>
      </motion.div>
    </Container>
  );
};

export default VerifyDocument; 