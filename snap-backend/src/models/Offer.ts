// src/models/Offer.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IOffer extends Document {
  taskId: mongoose.Types.ObjectId;
  helperId: mongoose.Types.ObjectId;
  amount: number;
  currency: string;           // ← Naya field
  message?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed'; // ← 'completed' add kiya
  completedAt?: Date;         // ← Naya field
  rating?: number;            // ← 1 se 5 tak rating
  review?: string;            // ← Optional review text
  createdAt: Date;
  updatedAt: Date;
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
  currency: { 
    type: String, 
    enum: ['PKR', 'USD'], 
    default: 'PKR'          // ← Default Rupees mein
  },
  message: { 
    type: String 
  },
  status: { 
    type: String, 
    enum: ['pending', 'accepted', 'rejected', 'completed'], 
    default: 'pending' 
  },
  completedAt: { 
    type: Date 
  },
  rating: { 
    type: Number, 
    min: 1, 
    max: 5 
  },
  review: { 
    type: String 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
}, { timestamps: true });   // ← timestamps use karo (updatedAt ke liye)

export default mongoose.model<IOffer>('Offer', OfferSchema);