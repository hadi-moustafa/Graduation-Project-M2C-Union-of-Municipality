import express from 'express';
import {
  getMunicipalities,
  getMunicipality,
  createMunicipality,
  updateMunicipality,
  deleteMunicipality,
  compareMunicipalities
} from '../controllers/municipalityController';

const router = express.Router();

// Municipality routes
router.get('/', getMunicipalities);
router.get('/compare', compareMunicipalities);
router.get('/:id', getMunicipality);
router.post('/', createMunicipality);
router.put('/:id', updateMunicipality);
router.delete('/:id', deleteMunicipality);

export default router; 