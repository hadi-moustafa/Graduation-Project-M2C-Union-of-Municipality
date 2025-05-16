import express from 'express';
import {
  createContact,
  getContacts,
  getContactById,
  getContactsByMunicipality,
  updateContact,
  deleteContact
} from '../controllers/contactController';

const router = express.Router();

// Create a new contact
router.post('/', createContact);

// Get all contacts
router.get('/', getContacts);

// Get contact by ID
router.get('/:id', getContactById);

// Get contacts by municipality
router.get('/municipality/:municipalityId', getContactsByMunicipality);

// Update contact
router.put('/:id', updateContact);

// Delete contact
router.delete('/:id', deleteContact);

export default router; 