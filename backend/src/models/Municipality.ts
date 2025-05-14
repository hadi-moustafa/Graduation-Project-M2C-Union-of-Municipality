import mongoose, { Document, Schema } from 'mongoose';

export interface IMunicipality extends Document {
  name: string;
  governor: string;
  governorate: string;
  population: number;
  area: number;
  budget: number;
  status: 'Active' | 'Inactive';
  projects: number;
  complaints: number;
  services: number;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const MunicipalitySchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  governor: {
    type: String,
    required: true,
    trim: true
  },
  governorate: {
    type: String,
    required: true,
    trim: true
  },
  population: {
    type: Number,
    required: true,
    min: 0
  },
  area: {
    type: Number,
    required: true,
    min: 0
  },
  budget: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  },
  projects: {
    type: Number,
    default: 0,
    min: 0
  },
  complaints: {
    type: Number,
    default: 0,
    min: 0
  },
  services: {
    type: Number,
    default: 0,
    min: 0
  },
  coordinates: {
    latitude: Number,
    longitude: Number
  }
}, {
  timestamps: true
});

export default mongoose.model<IMunicipality>('Municipality', MunicipalitySchema); 