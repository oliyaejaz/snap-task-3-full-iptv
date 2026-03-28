// src/models/Offer.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IOffer extends Document {
  taskId: mongoose.Types.ObjectId;
  helperId: mongoose.Types.ObjectId;
  amount: number;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}

const OfferSchema: Schema = new Schema({
  taskId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Task', 
    required: true 
  },
  helperId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  amount: { 
    type: Number, 
    required: true 
  },
  message: { 
    type: String 
  },
  status: { 
    type: String, 
    enum: ['pending', 'accepted', 'rejected'], 
    default: 'pending' 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

export default mongoose.model<IOffer>('Offer', OfferSchema);