import { Request, Response } from 'express';
import Contact from '../models/Contact';

// Create a new contact
export const createContact = async (req: Request, res: Response) => {
  try {
    const { municipalityId, municipalityName, email, phoneNumber, fax, governorPhone } = req.body;

    const contact = new Contact({
      municipalityId,
      municipalityName,
      email,
      phoneNumber,
      fax,
      governorPhone
    });

    await contact.save();
    res.status(201).json(contact);
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({ message: 'Error creating contact' });
  }
};

// Get all contacts
export const getContacts = async (req: Request, res: Response) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ message: 'Error fetching contacts' });
  }
};

// Get contact by ID
export const getContactById = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    res.json(contact);
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({ message: 'Error fetching contact' });
  }
};

// Get contacts by municipality
export const getContactsByMunicipality = async (req: Request, res: Response) => {
  try {
    const contacts = await Contact.find({ municipalityId: req.params.municipalityId });
    res.json(contacts);
  } catch (error) {
    console.error('Error fetching municipality contacts:', error);
    res.status(500).json({ message: 'Error fetching municipality contacts' });
  }
};

// Update contact
export const updateContact = async (req: Request, res: Response) => {
  try {
    const { email, phoneNumber, fax, governorPhone } = req.body;
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    contact.email = email || contact.email;
    contact.phoneNumber = phoneNumber || contact.phoneNumber;
    contact.fax = fax || contact.fax;
    contact.governorPhone = governorPhone || contact.governorPhone;

    await contact.save();
    res.json(contact);
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({ message: 'Error updating contact' });
  }
};

// Delete contact
export const deleteContact = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await contact.deleteOne();
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ message: 'Error deleting contact' });
  }
}; 