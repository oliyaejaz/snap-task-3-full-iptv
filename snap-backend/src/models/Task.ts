// src/models/Task.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description: string;
  budget?: number;
  category: string;                    // ← Naya field
  status: 'open' | 'in-progress' | 'completed';
  postedBy: mongoose.Types.ObjectId;
  location?: string;
  dueDate?: Date;
  createdAt: Date;
}

const TaskSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number },
  
  // ✅ Categories Added
  category: { 
    type: String, 
    required: true,
    enum: [
      "Shopping",
      "Groceries",
      "Fruits and Vegetables",
      "Food Delivery",
      "Documents Delivery",
      
      "Others"
    ] 
  },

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
  location: { 
    type: String 
  },
  dueDate: { 
    type: Date 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

export default mongoose.model<ITask>('Task', TaskSchema);