"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteResource = exports.updateResource = exports.createResource = exports.getResource = exports.getMunicipalityResources = void 0;
const Resource_1 = __importDefault(require("../models/Resource"));
// Get all resources for a municipality
const getMunicipalityResources = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const resources = yield Resource_1.default.find({ municipality: req.params.municipalityId });
        res.json(resources);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching resources', error });
    }
});
exports.getMunicipalityResources = getMunicipalityResources;
// Get single resource
const getResource = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const resource = yield Resource_1.default.findById(req.params.id);
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }
        res.json(resource);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching resource', error });
    }
});
exports.getResource = getResource;
// Create new resource
const createResource = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const resource = new Resource_1.default(Object.assign(Object.assign({}, req.body), { municipality: req.params.municipalityId }));
        yield resource.save();
        res.status(201).json(resource);
    }
    catch (error) {
        res.status(400).json({ message: 'Error creating resource', error });
    }
});
exports.createResource = createResource;
// Update resource
const updateResource = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const resource = yield Resource_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }
        res.json(resource);
    }
    catch (error) {
        res.status(400).json({ message: 'Error updating resource', error });
    }
});
exports.updateResource = updateResource;
// Delete resource
const deleteResource = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const resource = yield Resource_1.default.findByIdAndDelete(req.params.id);
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }
        res.json({ message: 'Resource deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting resource', error });
    }
});
exports.deleteResource = deleteResource;
