import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  User, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Home, 
  DollarSign, 
  PieChart, 
  CreditCard,
  Users,
  Bell
} from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = user?.role === 'admin' ? [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Users', path: '/admin' },
    { icon: DollarSign, label: 'Budgets', path: '/budgets' },
    { icon: CreditCard, label: 'Expenses', path: '/expenses' },
    { icon: PieChart, label: 'Reports', path: '/reports' },
  ] : [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: DollarSign, label: 'Budgets', path: '/budgets' },
    { icon: CreditCard, label: 'Expenses', path: '/expenses' },
    { icon: PieChart, label: 'Reports', path: '/reports' },
  ];

  return (
    <nav className="bg-yellow-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-yellow-100" />
              <span className="text-xl font-bold text-yellow-100">Personal Budget Tracker</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center space-x-1 px-3 py-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md transition-colors"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            ))}
            
            <div className="flex items-center space-x-2 ml-4">
              <button className="p-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md">
                <Bell className="h-5 w-5" />
              </button>
              
              <Link
                to="/profile"
                className="flex items-center space-x-1 p-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md"
              >
                <User className="h-5 w-5" />
              </Link>
              
              <Link
                to="/settings"
                className="p-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md"
              >
                <Settings className="h-5 w-5" />
              </Link>
              
              <button
                onClick={handleLogout}
                className="p-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center space-x-2 px-3 py-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              ))}
              
              <div className="border-t border-yellow-800 pt-2 mt-2">
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 px-3 py-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Link>
                
                <Link
                  to="/settings"
                  className="flex items-center space-x-2 px-3 py-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-3 py-2 text-yellow-100 hover:text-white hover:bg-yellow-800 rounded-md w-full text-left"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;