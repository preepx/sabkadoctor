import mongoose from 'mongoose';
import env from './env.js';

/**
 * Establishes and monitors the MongoDB connection via Mongoose.
 */
export async function connectDatabase() {
  if (!env.mongoUri) {
    throw new Error('MONGO_URI is missing in environment variables.');
  }

  mongoose.set('strictQuery', true);

  const conn = await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`[Database] MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}
