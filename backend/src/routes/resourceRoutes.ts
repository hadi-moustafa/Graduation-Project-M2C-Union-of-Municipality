import express from 'express';
import {
  getMunicipalityResources,
  getResource,
  createResource,
  updateResource,
  deleteResource
} from '../controllers/resourceController';

const router = express.Router({ mergeParams: true });

// Resource routes
router.get('/', getMunicipalityResources);
router.get('/:id', getResource);
router.post('/', createResource);
router.put('/:id', updateResource);
router.delete('/:id', deleteResource);

export default router; 