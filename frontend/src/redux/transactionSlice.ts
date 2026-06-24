import { createSlice, type PayloadAction } from '@reduxjs/toolkit';interface Transaction { _id: string; title: string; amount: number; type: 'income' | 'expense'; category: string; }
interface TransactionState { transactions: Transaction[]; }
const initialState: TransactionState = { transactions: [] };
const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: { setTransactions: (state, action: PayloadAction<Transaction[]>) => { state.transactions = action.payload; } },
});
export const { setTransactions } = transactionSlice.actions;
export default transactionSlice.reducer;