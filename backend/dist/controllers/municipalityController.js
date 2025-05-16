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
exports.compareMunicipalities = exports.deleteMunicipality = exports.updateMunicipality = exports.createMunicipality = exports.getMunicipality = exports.getMunicipalities = void 0;
const Municipality_1 = __importDefault(require("../models/Municipality"));
// Get all municipalities with optional filtering
const getMunicipalities = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { search, status, governorate } = req.query;
        const query = {};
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
        const municipalities = yield Municipality_1.default.find(query);
        res.json(municipalities);
    }
    catch (error) {
        const mongoError = error;
        console.error('Error fetching municipalities:', mongoError);
        res.status(500).json({ message: 'Error fetching municipalities', error: mongoError.message });
    }
});
exports.getMunicipalities = getMunicipalities;
// Get single municipality
const getMunicipality = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const municipality = yield Municipality_1.default.findById(req.params.id);
        if (!municipality) {
            return res.status(404).json({ message: 'Municipality not found' });
        }
        res.json(municipality);
    }
    catch (error) {
        const mongoError = error;
        console.error('Error fetching municipality:', mongoError);
        res.status(500).json({ message: 'Error fetching municipality', error: mongoError.message });
    }
});
exports.getMunicipality = getMunicipality;
// Create new municipality
const createMunicipality = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
        const municipality = new Municipality_1.default(municipalityData);
        const savedMunicipality = yield municipality.save();
        console.log('Successfully saved municipality to database:', {
            id: savedMunicipality._id,
            name: savedMunicipality.name,
            timestamp: new Date().toISOString()
        });
        res.status(201).json(savedMunicipality);
    }
    catch (error) {
        const mongoError = error;
        console.error('Error creating municipality:', mongoError);
        res.status(400).json({
            message: 'Error creating municipality',
            error: mongoError.message,
            details: mongoError.errors
        });
    }
});
exports.createMunicipality = createMunicipality;
// Update municipality
const updateMunicipality = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log('Updating municipality:', {
            id: req.params.id,
            updates: req.body
        });
        const municipality = yield Municipality_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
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
    }
    catch (error) {
        const mongoError = error;
        console.error('Error updating municipality:', mongoError);
        res.status(400).json({ message: 'Error updating municipality', error: mongoError.message });
    }
});
exports.updateMunicipality = updateMunicipality;
// Delete municipality
const deleteMunicipality = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log('Deleting municipality:', req.params.id);
        const municipality = yield Municipality_1.default.findByIdAndDelete(req.params.id);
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
    }
    catch (error) {
        const mongoError = error;
        console.error('Error deleting municipality:', mongoError);
        res.status(500).json({ message: 'Error deleting municipality', error: mongoError.message });
    }
});
exports.deleteMunicipality = deleteMunicipality;
// Compare municipalities
const compareMunicipalities = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { ids, comparisonType } = req.query;
        if (!ids || !comparisonType) {
            return res.status(400).json({ message: 'Missing required parameters' });
        }
        const municipalityIds = ids.split(',');
        const municipalities = yield Municipality_1.default.find({
            _id: { $in: municipalityIds }
        });
        const comparisonData = municipalities.map(municipality => ({
            name: municipality.name,
            value: municipality[comparisonType]
        }));
        res.json(comparisonData);
    }
    catch (error) {
        res.status(500).json({ message: 'Error comparing municipalities', error });
    }
});
exports.compareMunicipalities = compareMunicipalities;
