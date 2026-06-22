import mongoose, { Schema, Document } from 'mongoose';

// Define the shape of our data
export interface ITransaction extends Document {
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: Date;
}

// Define the Mongoose Schema
const TransactionSchema: Schema = new Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
  category: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

// Export the model
export default mongoose.model<ITransaction>('Transaction', TransactionSchema);