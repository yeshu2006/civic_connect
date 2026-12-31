import mongoose from 'mongoose';

let mongodInstance = null;
let cachedConnectionPromise = null;

export const connectDB = async () => {
  // Reuse active connection across warm serverless invocations
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (cachedConnectionPromise) {
    return cachedConnectionPromise;
  }

  const uri = process.env.MONGODB_URI;
  const isServerless = Boolean(process.env.VERCEL);

  cachedConnectionPromise = (async () => {
    if (uri && uri.trim() !== '') {
      try {
        console.log('Connecting to provided MongoDB URI...');
        await mongoose.connect(uri, {
          serverSelectionTimeoutMS: 8000,
          bufferCommands: false
        });
        console.log('MongoDB Connected to provided database URI successfully.');
        return mongoose.connection;
      } catch (err) {
        console.warn('Failed to connect to provided MONGODB_URI:', err.message);
        if (isServerless) {
          throw new Error(`MongoDB connection failed: ${err.message}`);
        }
        console.log('Falling back to local in-memory MongoDB server for development...');
      }
    } else if (isServerless) {
      throw new Error('MONGODB_URI environment variable is not set in Vercel project settings.');
    }

    // Local development fallback only (never runs on Vercel serverless)
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    mongodInstance = await MongoMemoryServer.create({
      instance: {
        dbName: 'civicconnect'
      }
    });
    const memoryUri = mongodInstance.getUri();
    console.log(`Starting Embedded MongoDB Memory Server at: ${memoryUri}`);
    await mongoose.connect(memoryUri);
    console.log('MongoDB Connected via in-memory server successfully.');
    return mongoose.connection;
  })();

  try {
    return await cachedConnectionPromise;
  } catch (err) {
    cachedConnectionPromise = null;
    if (isServerless) {
      throw err;
    }
    console.error('Fatal: Could not connect to any MongoDB instance:', err.message);
    process.exit(1);
  }
};

export const closeDB = async () => {
  try {
    cachedConnectionPromise = null;
    await mongoose.connection.close();
    if (mongodInstance) {
      await mongodInstance.stop();
    }
  } catch (err) {
    console.error('Error closing database connection:', err);
  }
};
