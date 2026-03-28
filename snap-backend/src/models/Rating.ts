// src/models/Rating.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IRating extends Document {
  taskId: mongoose.Types.ObjectId;
  raterId: mongoose.Types.ObjectId;
  ratedUserId: mongoose.Types.ObjectId;
  rating: number;        // 1 to 5 stars
  review?: string;
  createdAt: Date;
}

const RatingSchema: Schema = new Schema({
  taskId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Task', 
    required: true 
  },
  raterId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  ratedUserId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  review: { 
    type: String, 
    maxlength: 500 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

export default mongoose.model<IRating>('Rating', RatingSchema);