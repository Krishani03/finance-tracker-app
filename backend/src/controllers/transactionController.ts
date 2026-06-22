import { Request, Response } from 'express';
import Transaction from '../models/Transaction.js';

// Get all transactions
export const getTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Create a new transaction
export const createTransaction = async (req: Request, res: Response) => {
  try {
    const newTransaction = new Transaction(req.body);
    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  } catch (error) {
    // LOG THE ACTUAL ERROR TO YOUR TERMINAL
    console.error("DEBUG ERROR:", error); 
    res.status(400).json({ message: 'Invalid Transaction Data', details: error });
  }
};