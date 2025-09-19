import { User } from '../types';

// Mock data for demo purposes
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    email: 'user@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user',
    isActive: true,
    createdAt: '2024-01-02'
  }
];

export const authService = {
  async login(email: string, password: string) {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    return {
      user,
      token: 'mock-jwt-token-' + user.id
    };
  },

  async signup(email: string, password: string, firstName: string, lastName: string) {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      email,
      firstName,
      lastName,
      role: 'user',
      isActive: true,
      createdAt: new Date().toISOString()
    };

    mockUsers.push(newUser);

    return {
      user: newUser,
      token: 'mock-jwt-token-' + newUser.id
    };
  },

  async getCurrentUser(): Promise<User> {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token found');
    }

    const userId = token.split('-').pop();
    const user = mockUsers.find(u => u.id === userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    return user;
  },

  async updateProfile(userId: string, updates: Partial<User>): Promise<User> {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
    return mockUsers[userIndex];
  },

  async getAllUsers(): Promise<User[]> {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockUsers;
  },

  async suspendUser(userId: string): Promise<void> {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      mockUsers[userIndex].isActive = false;
    }
  },

  async deleteUser(userId: string): Promise<void> {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      mockUsers.splice(userIndex, 1);
    }
  }
};