import { Request, Response } from 'express';
import ServiceFeedback, { IServiceFeedback } from '../models/ServiceFeedback';

// Create new service feedback
export const createServiceFeedback = async (req: Request, res: Response) => {
  try {
    const feedbackData = {
      municipalityId: req.body.municipalityId,
      serviceName: req.body.serviceName,
      subject: req.body.subject,
      message: req.body.message,
      status: 'Pending'
    };

    const feedback = new ServiceFeedback(feedbackData);
    const savedFeedback = await feedback.save();
    
    res.status(201).json(savedFeedback);
  } catch (error) {
    console.error('Error creating service feedback:', error);
    res.status(400).json({ 
      message: 'Error creating service feedback', 
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get all service feedbacks
export const getServiceFeedbacks = async (req: Request, res: Response) => {
  try {
    const { municipalityId } = req.query;
    const query = municipalityId ? { municipalityId } : {};
    
    const feedbacks = await ServiceFeedback.find(query)
      .populate('municipalityId', 'name')
      .sort({ createdAt: -1 });
    
    res.json(feedbacks);
  } catch (error) {
    console.error('Error fetching service feedbacks:', error);
    res.status(500).json({ 
      message: 'Error fetching service feedbacks', 
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Update service feedback status
export const updateServiceFeedbackStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const feedback = await ServiceFeedback.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!feedback) {
      return res.status(404).json({ message: 'Service feedback not found' });
    }

    res.json(feedback);
  } catch (error) {
    console.error('Error updating service feedback:', error);
    res.status(400).json({ 
      message: 'Error updating service feedback', 
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}; 