import React from 'react';
import { Budget } from '../../types';
import { Calendar, DollarSign, Edit, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';

interface BudgetCardProps {
  budget: Budget;
  onEdit: (budget: Budget) => void;
  onDelete: (budgetId: string) => void;
}

const BudgetCard: React.FC<BudgetCardProps> = ({ budget, onEdit, onDelete }) => {
  const percentage = (budget.spent / budget.amount) * 100;
  const isOverBudget = percentage > 100;
  const isNearLimit = percentage > 80;

  const getStatusColor = () => {
    if (isOverBudget) return 'bg-red-500';
    if (isNearLimit) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStatusIcon = () => {
    if (isOverBudget) return <AlertTriangle className="w-5 h-5 text-red-500" />;
    if (isNearLimit) return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    return <CheckCircle className="w-5 h-5 text-green-500" />;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900 to-amber-700 p-4">
        <div className="flex justify-between items-start">
          <div className="text-white">
            <h3 className="text-lg font-semibold">{budget.category || 'General Budget'}</h3>
            <p className="text-amber-200 text-sm capitalize">{budget.period}</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(budget)}
              className="p-2 text-amber-100 hover:text-white hover:bg-amber-800 rounded-md transition-colors"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(budget.id)}
              className="p-2 text-amber-100 hover:text-white hover:bg-red-600 rounded-md transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Budget Amount */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-amber-600" />
            <span className="text-gray-600">Budget</span>
          </div>
          <span className="text-xl font-bold text-gray-900">${budget.amount.toFixed(2)}</span>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Spent: ${budget.spent.toFixed(2)}</span>
            <span>{percentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all ${getStatusColor()}`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-sm text-gray-500">
              Remaining: ${Math.max(budget.remaining, 0).toFixed(2)}
            </span>
            {getStatusIcon()}
          </div>
        </div>

        {/* Alert Messages */}
        {isOverBudget && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <p className="text-red-700 text-sm font-medium">Budget exceeded!</p>
            </div>
            <p className="text-red-600 text-xs mt-1">
              You're over budget by ${(budget.spent - budget.amount).toFixed(2)}
            </p>
          </div>
        )}

        {isNearLimit && !isOverBudget && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-yellow-500" />
              <p className="text-yellow-700 text-sm font-medium">Approaching limit</p>
            </div>
            <p className="text-yellow-600 text-xs mt-1">
              You've used {percentage.toFixed(1)}% of your budget
            </p>
          </div>
        )}

        {/* Date Range */}
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>
            {new Date(budget.startDate).toLocaleDateString()} - {new Date(budget.endDate).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BudgetCard;