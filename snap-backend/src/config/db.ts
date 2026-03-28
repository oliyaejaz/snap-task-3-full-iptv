// src/config/db.ts
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Sabse pehle dotenv load karo
dotenv.config();

const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      console.error('❌ MONGO_URI is missing in .env file');
      console.error('Current directory:', __dirname);
      console.error('Please check your .env file exists and has MONGO_URI');
      process.exit(1);
    }

    console.log('🔗 Trying to connect with URI:', mongoUri);

    const conn = await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB Connected successfully! Host: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;