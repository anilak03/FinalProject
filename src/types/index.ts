export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profilePicture?: string;
  role: 'user' | 'admin';
  isActive: boolean;
  createdAt: string;
}

export interface Budget {
  id: string;
  userId: string;
  amount: number;
  period: 'weekly' | 'monthly';
  category?: string;
  startDate: string;
  endDate: string;
  spent: number;
  remaining: number;
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  type: 'income' | 'expense';
  notes?: string;
}

export interface Settings {
  currency: string;
  language: string;
  notifications: {
    email: boolean;
    budgetAlert: boolean;
    goalReminder: boolean;
    weeklyReport: boolean;
    transactionUpdate: boolean;
  };
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  loading: boolean;
}