import mongoose, { Document, Schema } from 'mongoose';

export interface IResource extends Document {
  name: string;
  type: string;
  quantity: number;
  municipality: mongoose.Types.ObjectId;
  status: 'Available' | 'In Use' | 'Maintenance';
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ResourceSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  municipality: {
    type: Schema.Types.ObjectId,
    ref: 'Municipality',
    required: true
  },
  status: {
    type: String,
    enum: ['Available', 'In Use', 'Maintenance'],
    default: 'Available'
  },
  description: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.model<IResource>('Resource', ResourceSchema); 