import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { expenseService } from '../../services/expenseService';
import { Expense } from '../../types';
import ChartPie from './ChartPie';
import ChartBar from './ChartBar';
import ChartLine from './ChartLine';
import { Download, Calendar, TrendingUp, TrendingDown, PieChart } from 'lucide-react';

const Reports: React.FC = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('month');
  const [selectedChart, setSelectedChart] = useState('pie');

  useEffect(() => {
    if (user) {
      loadExpenses();
    }
  }, [user]);

  const loadExpenses = async () => {
    if (!user) return;
    try {
      const expenseData = await expenseService.getExpenses(user.id);
      setExpenses(expenseData);
    } catch (error) {
      console.error('Error loading expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterExpensesByDateRange = (expenses: Expense[]) => {
    const now = new Date();
    const startDate = new Date();

    switch (dateRange) {
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'quarter':
        startDate.setMonth(now.getMonth() - 3);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return expenses;
    }

    return expenses.filter(expense => new Date(expense.date) >= startDate);
  };

  const filteredExpenses = filterExpensesByDateRange(expenses);
  
  const totalIncome = filteredExpenses
    .filter(e => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpenses = filteredExpenses
    .filter(e => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);

  const balance = totalIncome - totalExpenses;

  const expensesByCategory = filteredExpenses
    .filter(e => e.type === 'expense')
    .reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);

  const handleExportCSV = () => {
    const csvContent = [
      ['Date', 'Type', 'Category', 'Description', 'Amount', 'Notes'],
      ...filteredExpenses.map(expense => [
        expense.date,
        expense.type,
        expense.category,
        expense.description,
        expense.amount.toString(),
        expense.notes || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `expenses_report_${dateRange}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    // Mock PDF export
    alert('PDF export functionality would be implemented here');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
        <div className="text-amber-900">Loading reports...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-900">Financial Reports</h1>
            <p className="text-amber-700 mt-2">Analyze your spending patterns and trends</p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
            </select>
            <div className="flex space-x-2">
              <button
                onClick={handleExportCSV}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>CSV</span>
              </button>
              <button
                onClick={handleExportPDF}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Income</p>
                <p className="text-2xl font-bold text-green-600">${totalIncome.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Expenses</p>
                <p className="text-2xl font-bold text-red-600">${totalExpenses.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Net Balance</p>
                <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${balance.toFixed(2)}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                balance >= 0 ? 'bg-green-100' : 'bg-red-100'
              }`}>
                <PieChart className={`w-6 h-6 ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Chart Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium">Chart Type:</span>
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedChart('pie')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedChart === 'pie' 
                    ? 'bg-amber-900 text-white' 
                    : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                }`}
              >
                Pie Chart
              </button>
              <button
                onClick={() => setSelectedChart('bar')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedChart === 'bar' 
                    ? 'bg-amber-900 text-white' 
                    : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                }`}
              >
                Bar Chart
              </button>
              <button
                onClick={() => setSelectedChart('line')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedChart === 'line' 
                    ? 'bg-amber-900 text-white' 
                    : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                }`}
              >
                Line Chart
              </button>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Expenses by Category
            </h3>
            {selectedChart === 'pie' && <ChartPie data={expensesByCategory} />}
            {selectedChart === 'bar' && <ChartBar data={expensesByCategory} />}
            {selectedChart === 'line' && <ChartLine expenses={filteredExpenses} />}
          </div>

          {/* Category Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Category Breakdown
            </h3>
            <div className="space-y-4">
              {Object.entries(expensesByCategory)
                .sort(([,a], [,b]) => b - a)
                .map(([category, amount]) => {
                  const percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
                  return (
                    <div key={category} className="flex items-center justify-between">
                      <div className="flex items-center flex-1">
                        <div className="w-32">
                          <span className="text-sm font-medium text-gray-900">{category}</span>
                        </div>
                        <div className="flex-1 mx-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-amber-600 h-2 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-gray-900">
                            ${amount.toFixed(2)}
                          </div>
                          <div className="text-xs text-gray-500">
                            {percentage.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
            
            {Object.keys(expensesByCategory).length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No expense data available for the selected period</p>
              </div>
            )}
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Summary</h3>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-amber-700">Average Weekly Income</p>
                <p className="text-xl font-bold text-green-600">
                  ${(totalIncome / 4).toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-amber-700">Average Weekly Expenses</p>
                <p className="text-xl font-bold text-red-600">
                  ${(totalExpenses / 4).toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-amber-700">Weekly Savings Rate</p>
                <p className={`text-xl font-bold ${
                  totalIncome > 0 ? 'text-green-600' : 'text-gray-600'
                }`}>
                  {totalIncome > 0 ? ((1 - totalExpenses / totalIncome) * 100).toFixed(1) : 0}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;