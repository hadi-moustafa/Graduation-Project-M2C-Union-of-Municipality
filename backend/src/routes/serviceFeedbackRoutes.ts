import express from 'express';
import {
  createServiceFeedback,
  getServiceFeedbacks,
  updateServiceFeedbackStatus
} from '../controllers/serviceFeedbackController';

const router = express.Router();

// Service feedback routes
router.post('/', createServiceFeedback);
router.get('/', getServiceFeedbacks);
router.patch('/:id/status', updateServiceFeedbackStatus);

export default router; 