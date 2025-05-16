"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const municipalityController_1 = require("../controllers/municipalityController");
const router = express_1.default.Router();
// Municipality routes
router.get('/', municipalityController_1.getMunicipalities);
router.get('/compare', municipalityController_1.compareMunicipalities);
router.get('/:id', municipalityController_1.getMunicipality);
router.post('/', municipalityController_1.createMunicipality);
router.put('/:id', municipalityController_1.updateMunicipality);
router.delete('/:id', municipalityController_1.deleteMunicipality);
exports.default = router;
