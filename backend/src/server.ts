import dotenv from 'dotenv';
import path from 'path';

// Force dotenv to look at the exact file path
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

console.log("DEBUG: Checking directory:", process.cwd());
console.log("DEBUG: Is JWT_SECRET loaded?", process.env.JWT_SECRET);
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import transactionRoutes from './routes/transactionRoutes.js';
import authRoutes from './routes/authRoutes.js'; 



const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/transactions', transactionRoutes);
app.use('/api/auth', authRoutes); 

const start = async () => {
  try {
    await connectDB(); 
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

start();