import mongoose, { Document, Schema } from 'mongoose';

export interface IReport extends Document {
  title: string;
  municipalityId: string;
  municipalityName: string;
  startDate: string;
  endDate: string;
  type: 'financial' | 'progress' | 'summary';
  content: string;
  createdAt: string;
}

const reportSchema = new Schema<IReport>({
  title: {
    type: String,
    required: true,
  },
  municipalityId: {
    type: String,
    required: true,
  },
  municipalityName: {
    type: String,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
  endDate: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['financial', 'progress', 'summary'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: String,
    required: true,
  },
});

export default mongoose.model<IReport>('Report', reportSchema); 