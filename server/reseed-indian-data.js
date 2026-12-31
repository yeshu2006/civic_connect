import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

import { connectDB, closeDB } from './config/db.js';
import { seedInitialData } from './utils/seedData.js';

const run = async () => {
  try {
    await connectDB();
    const result = await seedInitialData({
      forceReset: true,
      includeSampleIssues: true
    });
    console.log('Fresh Indian dataset ready:', result);
  } catch (err) {
    console.error('Reseed failed:', err);
    process.exitCode = 1;
  } finally {
    await closeDB();
  }
};

run();
