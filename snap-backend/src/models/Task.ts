// src/models/Task.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description: string;
  budget?: number;
  status: 'open' | 'in-progress' | 'completed';
  postedBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

const TaskSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number },
  status: { 
    type: String, 
    enum: ['open', 'in-progress', 'completed'], 
    default: 'open' 
  },
  postedBy: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ITask>('Task', TaskSchema);