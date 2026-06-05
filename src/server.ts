import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import { connectDB } from './config/database';
import { env } from './utils/validateEnv';

const PORT = parseInt(env.PORT, 10);

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

start();