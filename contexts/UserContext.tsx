import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserPlan } from '@/types/pricing';
import { getDefaultUserPlan } from '@/types/pricing';

interface UserContextType {
  userPlan: UserPlan;
  setUserPlan: (plan: UserPlan) => void;
  useOperation: () => boolean;
  canExport: () => boolean;
  canUsePremiumTemplates: () => boolean;
  operationsRemaining: () => number;
  resetOperations: () => void;
  getTimeUntilReset: () => string;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userPlan, setUserPlanState] = useState<UserPlan>(() => {
    // Charger depuis localStorage
    const saved = localStorage.getItem('userPlan');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return getDefaultUserPlan();
      }
    }
    return getDefaultUserPlan();
  });

  // Sauvegarder dans localStorage
  const setUserPlan = (plan: UserPlan) => {
    setUserPlanState(plan);
    localStorage.setItem('userPlan', JSON.stringify(plan));
  };

  // Vérifier si les opérations ont expiré et réinitialiser si nécessaire
  useEffect(() => {
    const checkExpiry = () => {
      if (new Date(userPlan.expiresAt) < new Date()) {
        const newPlan = { ...userPlan, operationsUsed: 0, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() };
        setUserPlan(newPlan);
      }
    };

    checkExpiry();
    const interval = setInterval(checkExpiry, 60000); // Vérifier chaque minute
    return () => clearInterval(interval);
  }, [userPlan, setUserPlan]);

  const useOperation = (): boolean => {
    if (operationsRemaining() > 0) {
      const newPlan = {
        ...userPlan,
        operationsUsed: userPlan.operationsUsed + 1
      };
      setUserPlan(newPlan);
      return true;
    }
    return false;
  };

  const canExport = (): boolean => {
    return operationsRemaining() > 0;
  };

  const canUsePremiumTemplates = (): boolean => {
    return userPlan.isPremiumTemplates;
  };

  const operationsRemaining = (): number => {
    return Math.max(0, userPlan.operationsLimit - userPlan.operationsUsed);
  };

  const resetOperations = () => {
    const newPlan = { ...userPlan, operationsUsed: 0, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() };
    setUserPlan(newPlan);
  };

  const getTimeUntilReset = (): string => {
    const expiryDate = new Date(userPlan.expiresAt);
    const now = new Date();
    const diffMs = expiryDate.getTime() - now.getTime();
    
    if (diffMs <= 0) {
      return 'Réinitialisation en cours...';
    }
    
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days}j ${hours}h`;
    }
    return `${hours}h`;
  };

  return (
    <UserContext.Provider
      value={{
        userPlan,
        setUserPlan,
        useOperation,
        canExport,
        canUsePremiumTemplates,
        operationsRemaining,
        resetOperations,
        getTimeUntilReset
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
