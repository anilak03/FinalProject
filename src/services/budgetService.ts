import { Budget } from '../types';

// Mock data
const mockBudgets: Budget[] = [
  {
    id: '1',
    userId: '2',
    amount: 1000,
    period: 'monthly',
    category: 'General',
    startDate: '2024-01-01',
    endDate: '2024-01-31',
    spent: 750,
    remaining: 250
  },
  {
    id: '2',
    userId: '2',
    amount: 200,
    period: 'weekly',
    category: 'Food',
    startDate: '2024-01-15',
    endDate: '2024-01-21',
    spent: 180,
    remaining: 20
  }
];

export const budgetService = {
  async getBudgets(userId: string): Promise<Budget[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockBudgets.filter(b => b.userId === userId);
  },

  async createBudget(budget: Omit<Budget, 'id' | 'spent' | 'remaining'>): Promise<Budget> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newBudget: Budget = {
      ...budget,
      id: (mockBudgets.length + 1).toString(),
      spent: 0,
      remaining: budget.amount
    };

    mockBudgets.push(newBudget);
    return newBudget;
  },

  async updateBudget(budgetId: string, updates: Partial<Budget>): Promise<Budget> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const budgetIndex = mockBudgets.findIndex(b => b.id === budgetId);
    if (budgetIndex === -1) {
      throw new Error('Budget not found');
    }

    mockBudgets[budgetIndex] = { ...mockBudgets[budgetIndex], ...updates };
    return mockBudgets[budgetIndex];
  },

  async deleteBudget(budgetId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const budgetIndex = mockBudgets.findIndex(b => b.id === budgetId);
    if (budgetIndex !== -1) {
      mockBudgets.splice(budgetIndex, 1);
    }
  }
};