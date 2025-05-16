"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const resourceController_1 = require("../controllers/resourceController");
const router = express_1.default.Router({ mergeParams: true });
// Resource routes
router.get('/', resourceController_1.getMunicipalityResources);
router.get('/:id', resourceController_1.getResource);
router.post('/', resourceController_1.createResource);
router.put('/:id', resourceController_1.updateResource);
router.delete('/:id', resourceController_1.deleteResource);
exports.default = router;
