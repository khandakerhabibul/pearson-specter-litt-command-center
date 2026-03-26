'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/common/types';

interface UserContextType {
  user: User | null;
  setRole: (role: 'processor' | 'attorney') => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // NOTE - Fetch initial user
    fetch('/api/user')
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch user:', err);
        setIsLoading(false);
      });
  }, []);

  const setRole = (role: 'processor' | 'attorney') => {
    if (user) {
      setUser({ ...user, role });
    }
  };

  return (
    <UserContext.Provider value={{ user, setRole, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
