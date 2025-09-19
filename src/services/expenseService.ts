import { Expense } from '../types';

// Mock data
const mockExpenses: Expense[] = [
  {
    id: '1',
    userId: '2',
    amount: 50,
    category: 'Food',
    description: 'Groceries',
    date: '2024-01-15',
    type: 'expense',
    notes: 'Weekly grocery shopping'
  },
  {
    id: '2',
    userId: '2',
    amount: 3000,
    category: 'Income',
    description: 'Salary',
    date: '2024-01-01',
    type: 'income'
  },
  {
    id: '3',
    userId: '2',
    amount: 25,
    category: 'Transport',
    description: 'Gas',
    date: '2024-01-10',
    type: 'expense'
  }
];

export const expenseService = {
  async getExpenses(userId: string): Promise<Expense[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockExpenses.filter(e => e.userId === userId);
  },

  async createExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newExpense: Expense = {
      ...expense,
      id: (mockExpenses.length + 1).toString()
    };

    mockExpenses.push(newExpense);
    return newExpense;
  },

  async updateExpense(expenseId: string, updates: Partial<Expense>): Promise<Expense> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const expenseIndex = mockExpenses.findIndex(e => e.id === expenseId);
    if (expenseIndex === -1) {
      throw new Error('Expense not found');
    }

    mockExpenses[expenseIndex] = { ...mockExpenses[expenseIndex], ...updates };
    return mockExpenses[expenseIndex];
  },

  async deleteExpense(expenseId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const expenseIndex = mockExpenses.findIndex(e => e.id === expenseId);
    if (expenseIndex !== -1) {
      mockExpenses.splice(expenseIndex, 1);
    }
  }
};