import { Request, Response } from 'express';
import Report, { IReport } from '../models/Report';

// Create a new report
export const createReport = async (req: Request, res: Response) => {
  try {
    console.log('Received report data:', req.body);
    
    const {
      title = '',
      municipalityId = '',
      municipalityName = '',
      startDate = new Date().toISOString(),
      endDate = new Date().toISOString(),
      type = 'summary',
      content = '',
      createdAt = new Date().toISOString(),
    } = req.body;

    console.log('Processed report data:', {
      title,
      municipalityId,
      municipalityName,
      startDate,
      endDate,
      type,
      content,
      createdAt,
    });

    // Validate report type
    if (!['financial', 'progress', 'summary'].includes(type)) {
      return res.status(400).json({ 
        message: 'Invalid report type',
        details: { type }
      });
    }

    const report = new Report({
      title,
      municipalityId,
      municipalityName,
      startDate,
      endDate,
      type,
      content,
      createdAt,
    });

    console.log('Attempting to save report...');
    const savedReport = await report.save();
    console.log('Report saved successfully:', savedReport);
    
    res.status(201).json(savedReport);
  } catch (error) {
    console.error('Detailed error creating report:', {
      error,
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      body: req.body
    });
    
    if (error instanceof Error) {
      res.status(500).json({ 
        message: 'Error creating report',
        details: error.message,
        stack: error.stack
      });
    } else {
      res.status(500).json({ 
        message: 'Error creating report',
        details: 'Unknown error occurred'
      });
    }
  }
};

// Get all reports
export const getReports = async (req: Request, res: Response) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ message: 'Error fetching reports' });
  }
};

// Get reports by municipality
export const getReportsByMunicipality = async (req: Request, res: Response) => {
  try {
    const { municipalityId } = req.params;
    const reports = await Report.find({ municipalityId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports by municipality:', error);
    res.status(500).json({ message: 'Error fetching reports by municipality' });
  }
};

// Get a single report by ID
export const getReportById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const report = await Report.findById(id);
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }
    
    res.json(report);
  } catch (error) {
    console.error('Error fetching report:', error);
    res.status(500).json({ message: 'Error fetching report' });
  }
};

// Update a report
export const updateReport = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, content, type } = req.body;

    const report = await Report.findById(id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    report.title = title;
    report.content = content;
    report.type = type;

    await report.save();
    res.json(report);
  } catch (error) {
    console.error('Error updating report:', error);
    res.status(500).json({ message: 'Error updating report' });
  }
};

// Delete a report
export const deleteReport = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const report = await Report.findById(id);
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    await report.deleteOne();
    res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    console.error('Error deleting report:', error);
    res.status(500).json({ message: 'Error deleting report' });
  }
}; 