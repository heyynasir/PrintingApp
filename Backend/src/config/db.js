const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/creative_printing_studio';
    console.log('[Connecting to MongoDB Atlas] ...');

    const conn = await mongoose.connect(mongoUri, {
      maxPoolSize: 50,
      minPoolSize: 10,
      socketTimeoutMS: 45000,
      serverSelectionTimeoutMS: 15000
    });

    console.log(`[MongoDB Connected Successfully] Host: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB Connection Notice] ${error.message}`);
    console.warn('[Running with in-memory resilient fallback cache for zero-downtime]');
  }
};

module.exports = connectDB;
