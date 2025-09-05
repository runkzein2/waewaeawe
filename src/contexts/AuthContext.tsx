
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  isAdmin: boolean;
  pendingTopUp: number | null;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  requestTopUp: (amount: number) => void;
  approveTopUp: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Mock login function - would be replaced with actual API call
  const login = async (email: string, password: string) => {
    // This is a mock implementation
    if (email && password) {
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: email,
        balance: 0,
        isAdmin: email.includes('admin'),
        pendingTopUp: null
      };
      setUser(mockUser);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const requestTopUp = (amount: number) => {
    if (user) {
      setUser({
        ...user,
        pendingTopUp: amount
      });
    }
  };

  const approveTopUp = (userId: string) => {
    if (user && user.id === userId && user.pendingTopUp) {
      setUser({
        ...user,
        balance: user.balance + (user.pendingTopUp || 0),
        pendingTopUp: null
      });
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user,
      login,
      logout,
      requestTopUp,
      approveTopUp
    }}>
      {children}
    </AuthContext.Provider>
  );
}
