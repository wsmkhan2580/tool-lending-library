const mongoose = require('mongoose');

const MAX_RETRIES = 5;
const RETRY_DELAY_MS = 3000;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Establishes a connection to MongoDB using the URI provided in the
 * environment variables. Retries a handful of times with a fixed delay
 * before giving up, since transient DNS/network hiccups (common right
 * after a fresh Atlas cluster or a cold-started host) shouldn't crash
 * the whole server on the first attempt.
 */
const connectDB = async (attempt = 1) => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`[Database] MongoDB connected: ${conn.connection.host}`);

    mongoose.connection.on('disconnected', () => {
      console.warn('[Database] MongoDB disconnected. Attempting to reconnect...');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('[Database] MongoDB reconnected.');
    });
  } catch (error) {
    console.error(
      `[Database] Connection attempt ${attempt}/${MAX_RETRIES} failed: ${error.message}`
    );

    if (attempt < MAX_RETRIES) {
      await delay(RETRY_DELAY_MS);
      return connectDB(attempt + 1);
    }

    console.error('[Database] All connection attempts exhausted. Exiting process.');
    process.exit(1);
  }
};

module.exports = connectDB;
