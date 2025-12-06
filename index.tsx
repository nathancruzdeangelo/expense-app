import { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Trash2 } from 'lucide-react';

interface Expense {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const categories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Other'];

  const handleSubmit = () => {
    if (!description || !amount) return;

    const newExpense: Expense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString()
    };

    setExpenses([newExpense, ...expenses]);
    setDescription('');
    setAmount('');
    setCategory('Food');
  };

  const handleDelete = (id: number) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <DollarSign className="w-10 h-10 text-purple-600" />
            Expense Tracker
          </h1>
          <p className="text-gray-600 mb-8">Track your daily expenses</p>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Total Expenses</p>
                  <p className="text-3xl font-bold">${totalExpense.toFixed(2)}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-purple-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Transactions</p>
                  <p className="text-3xl font-bold">{expenses.length}</p>
                </div>
                <TrendingDown className="w-12 h-12 text-blue-200" />
              </div>
            </div>
          </div>

          {/* Add Expense Form */}
          <div className="mb-8 p-6 bg-gray-50 rounded-xl">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Expense</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <button
              onClick={handleSubmit}
              className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
            >
              Add Expense
            </button>
          </div>

          {/* Category Breakdown */}
          {Object.keys(categoryTotals).length > 0 && (
            <div className="mb-8 p-6 bg-gray-50 rounded-xl">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">By Category</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {Object.entries(categoryTotals).map(([cat, total]) => (
                  <div key={cat} className="bg-white p-3 rounded-lg text-center shadow-sm">
                    <p className="text-gray-600 text-sm">{cat}</p>
                    <p className="text-lg font-bold text-purple-600">${total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expense List */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Expenses</h2>
            {expenses.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No expenses yet. Add your first expense above!</p>
            ) : (
              <div className="space-y-2">
                {expenses.map(expense => (
                  <div
                    key={expense.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{expense.description}</p>
                      <p className="text-sm text-gray-500">{expense.category} • {expense.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-bold text-purple-600">${expense.amount.toFixed(2)}</span>
                      <button
                        onClick={() => handleDelete(expense.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
