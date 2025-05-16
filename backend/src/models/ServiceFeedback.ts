import mongoose, { Document, Schema } from 'mongoose';

export interface IServiceFeedback extends Document {
  municipalityId: mongoose.Types.ObjectId;
  serviceName: string;
  subject: string;
  message: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  createdAt: Date;
  updatedAt: Date;
}

const ServiceFeedbackSchema: Schema = new Schema({
  municipalityId: {
    type: Schema.Types.ObjectId,
    ref: 'Municipality',
    required: true
  },
  serviceName: {
    type: String,
    required: true,
    trim: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Resolved'],
    default: 'Pending'
  }
}, {
  timestamps: true
});

export default mongoose.model<IServiceFeedback>('ServiceFeedback', ServiceFeedbackSchema); 