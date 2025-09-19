import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Expense } from '../../types';

interface ChartLineProps {
  expenses: Expense[];
}

const ChartLine: React.FC<ChartLineProps> = ({ expenses }) => {
  // Group expenses by date
  const expensesByDate = expenses.reduce((acc, expense) => {
    const date = expense.date;
    if (!acc[date]) {
      acc[date] = { income: 0, expenses: 0 };
    }
    
    if (expense.type === 'income') {
      acc[date].income += expense.amount;
    } else {
      acc[date].expenses += expense.amount;
    }
    
    return acc;
  }, {} as Record<string, { income: number; expenses: number }>);

  // Convert to chart data and sort by date
  const chartData = Object.entries(expensesByDate)
    .map(([date, amounts]) => ({
      date: new Date(date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      }),
      income: amounts.income,
      expenses: amounts.expenses,
      net: amounts.income - amounts.expenses
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-30); // Show last 30 data points

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={chartData}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="date"
          fontSize={12}
        />
        <YAxis 
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip 
          formatter={(value: number, name: string) => [`$${value.toFixed(2)}`, name]}
          labelStyle={{ color: '#374151' }}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="income" 
          stroke="#059669" 
          strokeWidth={2}
          name="Income"
          dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
        />
        <Line 
          type="monotone" 
          dataKey="expenses" 
          stroke="#DC2626" 
          strokeWidth={2}
          name="Expenses"
          dot={{ fill: '#DC2626', strokeWidth: 2, r: 4 }}
        />
        <Line 
          type="monotone" 
          dataKey="net" 
          stroke="#D97706" 
          strokeWidth={2}
          strokeDasharray="5 5"
          name="Net Balance"
          dot={{ fill: '#D97706', strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ChartLine;