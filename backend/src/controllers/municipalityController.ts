import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Municipality, { IMunicipality } from '../models/Municipality';

interface MongoError extends Error {
  errors?: { [key: string]: { message: string } };
}

// Get all municipalities with optional filtering
export const getMunicipalities = async (req: Request, res: Response) => {
  try {
    const { search, status, governorate } = req.query;
    const query: any = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { governor: { $regex: search, $options: 'i' } }
      ];
    }

    if (status) {
      query.status = status;
    }

    if (governorate) {
      query.governorate = governorate;
    }

    const municipalities = await Municipality.find(query);
    res.json(municipalities);
  } catch (error) {
    const mongoError = error as MongoError;
    console.error('Error fetching municipalities:', mongoError);
    res.status(500).json({ message: 'Error fetching municipalities', error: mongoError.message });
  }
};

// Get single municipality
export const getMunicipality = async (req: Request, res: Response) => {
  try {
    const municipality = await Municipality.findById(req.params.id);
    if (!municipality) {
      return res.status(404).json({ message: 'Municipality not found' });
    }
    res.json(municipality);
  } catch (error) {
    const mongoError = error as MongoError;
    console.error('Error fetching municipality:', mongoError);
    res.status(500).json({ message: 'Error fetching municipality', error: mongoError.message });
  }
};

// Create new municipality
export const createMunicipality = async (req: Request, res: Response) => {
  try {
    console.log('Received request body:', req.body);
    
    const municipalityData = {
      name: req.body.name,
      governor: req.body.governor,
      governorate: req.body.governorate,
      population: Number(req.body.population),
      area: Number(req.body.area),
      budget: Number(req.body.budget),
      status: req.body.status || 'Active',
      projects: Number(req.body.projects) || 0,
      complaints: Number(req.body.complaints) || 0,
      services: Number(req.body.services) || 0,
    };

    console.log('Processed municipality data:', municipalityData);

    const municipality = new Municipality(municipalityData);
    const savedMunicipality = await municipality.save();
    console.log('Successfully saved municipality to database:', {
      id: savedMunicipality._id,
      name: savedMunicipality.name,
      timestamp: new Date().toISOString()
    });
    res.status(201).json(savedMunicipality);
  } catch (error) {
    const mongoError = error as MongoError;
    console.error('Error creating municipality:', mongoError);
    res.status(400).json({ 
      message: 'Error creating municipality', 
      error: mongoError.message,
      details: mongoError.errors
    });
  }
};

// Update municipality
export const updateMunicipality = async (req: Request, res: Response) => {
  try {
    console.log('Updating municipality:', {
      id: req.params.id,
      updates: req.body
    });

    const municipality = await Municipality.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!municipality) {
      console.log('Municipality not found:', req.params.id);
      return res.status(404).json({ message: 'Municipality not found' });
    }

    console.log('Successfully updated municipality in database:', {
      id: municipality._id,
      name: municipality.name,
      timestamp: new Date().toISOString()
    });
    
    res.json(municipality);
  } catch (error) {
    const mongoError = error as MongoError;
    console.error('Error updating municipality:', mongoError);
    res.status(400).json({ message: 'Error updating municipality', error: mongoError.message });
  }
};

// Delete municipality
export const deleteMunicipality = async (req: Request, res: Response) => {
  try {
    console.log('Deleting municipality:', req.params.id);

    const municipality = await Municipality.findByIdAndDelete(req.params.id);
    
    if (!municipality) {
      console.log('Municipality not found:', req.params.id);
      return res.status(404).json({ message: 'Municipality not found' });
    }

    console.log('Successfully deleted municipality from database:', {
      id: municipality._id,
      name: municipality.name,
      timestamp: new Date().toISOString()
    });
    
    res.json({ message: 'Municipality deleted successfully' });
  } catch (error) {
    const mongoError = error as MongoError;
    console.error('Error deleting municipality:', mongoError);
    res.status(500).json({ message: 'Error deleting municipality', error: mongoError.message });
  }
};

// Compare municipalities
export const compareMunicipalities = async (req: Request, res: Response) => {
  try {
    const { ids, comparisonType } = req.query;
    if (!ids || !comparisonType) {
      return res.status(400).json({ message: 'Missing required parameters' });
    }

    const municipalityIds = (ids as string).split(',');
    const municipalities = await Municipality.find({
      _id: { $in: municipalityIds }
    });

    const comparisonData = municipalities.map(municipality => ({
      name: municipality.name,
      value: municipality[comparisonType as keyof IMunicipality]
    }));

    res.json(comparisonData);
  } catch (error) {
    res.status(500).json({ message: 'Error comparing municipalities', error });
  }
}; 