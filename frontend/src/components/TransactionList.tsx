import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../api/axiosConfig';
import { setTransactions } from '../redux/transactionSlice';
import type { RootState } from '../redux/store';

const TransactionList = () => {
  const dispatch = useDispatch();
  const transactions = useSelector((state: RootState) => state.transactions.transactions);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await api.get('/transactions');
        dispatch(setTransactions(response.data));
      } catch (error) {
        console.error("Failed to fetch transactions", error);
      }
    };

    fetchTransactions();
  }, [dispatch]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Your Transactions</h2>
      <div className="grid gap-4">
        {transactions.map((t) => (
          <div key={t._id} className="p-4 bg-white shadow rounded-lg flex justify-between">
            <div>
              <h3 className="font-semibold">{t.title}</h3>
              <p className="text-sm text-gray-500">{t.category}</p>
            </div>
            <div className={`font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
              {t.type === 'income' ? '+' : '-'}${t.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;