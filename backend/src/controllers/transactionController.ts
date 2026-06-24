import { Request, Response } from 'express';
import Transaction from '../models/Transaction.js';

// Get all transactions
export const getTransactions = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

   
    const transactions = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
    
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Create a new transaction
export const createTransaction = async (req: Request, res: Response) => {
  try {
   
    if (!req.user) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const transactionData = {
      ...req.body,
      user: req.user.id 
    };
    
    const newTransaction = new Transaction(transactionData);
    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  } catch (error) {
    res.status(400).json({ message: 'Invalid Transaction Data' });
  }
};



