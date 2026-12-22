import dns from 'node:dns';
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

  let conn;
  try {
    conn = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
  } catch (error) {
    const isSrvRefused =
      env.mongoUri.startsWith('mongodb+srv://') &&
      ((error?.code === 'ECONNREFUSED' && error?.syscall === 'querySrv') ||
        error?.message?.includes('querySrv ECONNREFUSED'));

    if (!isSrvRefused) {
      throw error;
    }

    console.warn('[Database] Default DNS refused SRV lookup. Retrying with public DNS (8.8.8.8, 1.1.1.1)...');
    dns.setServers(['8.8.8.8', '1.1.1.1']);
    conn = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
  }

  console.log(`[Database] MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}
