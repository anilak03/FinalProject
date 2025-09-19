import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { budgetService } from '../../services/budgetService';
import { Budget } from '../../types';
import BudgetCard from './BudgetCard';
import BudgetForm from './BudgetForm';
import { Plus } from 'lucide-react';

const Budgets: React.FC = () => {
  const { user } = useAuth();
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadBudgets();
    }
  }, [user]);

  const loadBudgets = async () => {
    if (!user) return;
    try {
      const budgetData = await budgetService.getBudgets(user.id);
      setBudgets(budgetData);
    } catch (error) {
      console.error('Error loading budgets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBudget = async (budgetData: Omit<Budget, 'id' | 'spent' | 'remaining'>) => {
    try {
      const newBudget = await budgetService.createBudget(budgetData);
      setBudgets([...budgets, newBudget]);
      setShowForm(false);
    } catch (error) {
      console.error('Error creating budget:', error);
    }
  };

  const handleEditBudget = async (budgetId: string, updates: Partial<Budget>) => {
    try {
      const updatedBudget = await budgetService.updateBudget(budgetId, updates);
      setBudgets(budgets.map(b => b.id === budgetId ? updatedBudget : b));
      setEditingBudget(null);
    } catch (error) {
      console.error('Error updating budget:', error);
    }
  };

  const handleDeleteBudget = async (budgetId: string) => {
    try {
      await budgetService.deleteBudget(budgetId);
      setBudgets(budgets.filter(b => b.id !== budgetId));
    } catch (error) {
      console.error('Error deleting budget:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
        <div className="text-amber-900">Loading budgets...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-900">Budget Management</h1>
            <p className="text-amber-700 mt-2">Track and manage your spending limits</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors shadow-lg"
          >
            <Plus className="w-5 h-5" />
            <span>New Budget</span>
          </button>
        </div>

        {budgets.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">No budgets yet</h3>
            <p className="text-gray-500 mb-6">Create your first budget to start tracking your spending</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors"
            >
              Create Budget
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {budgets.map((budget) => (
              <BudgetCard
                key={budget.id}
                budget={budget}
                onEdit={(budget) => setEditingBudget(budget)}
                onDelete={handleDeleteBudget}
              />
            ))}
          </div>
        )}

        {showForm && (
          <BudgetForm
            onSubmit={handleCreateBudget}
            onCancel={() => setShowForm(false)}
            userId={user?.id || ''}
          />
        )}

        {editingBudget && (
          <BudgetForm
            budget={editingBudget}
            onSubmit={(budgetData) => handleEditBudget(editingBudget.id, budgetData)}
            onCancel={() => setEditingBudget(null)}
            userId={user?.id || ''}
          />
        )}
      </div>
    </div>
  );
};

export default Budgets;