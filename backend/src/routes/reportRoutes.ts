import express from 'express';
import {
  createReport,
  getReports,
  getReportsByMunicipality,
  getReportById,
  updateReport,
  deleteReport,
} from '../controllers/reportController';

const router = express.Router();

// Create a new report
router.post('/', createReport);

// Get all reports
router.get('/', getReports);

// Get reports by municipality
router.get('/municipality/:municipalityId', getReportsByMunicipality);

// Get a single report by ID
router.get('/:id', getReportById);

// Update a report
router.put('/:id', updateReport);

// Delete a report
router.delete('/:id', deleteReport);

export default router; 