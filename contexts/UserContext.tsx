import React, { createContext, useContext, useState } from 'react';
import type { UserPlan } from '@/types/pricing';
import { getDefaultUserPlan } from '@/types/pricing';

interface UserContextType {
  userPlan: UserPlan;
  setUserPlan: (plan: UserPlan) => void;
  useOperation: () => boolean;
  canExport: () => boolean;
  canUsePremiumTemplates: () => boolean;
  operationsRemaining: () => number;
  operationsUsed: number;
  operationsLimit: number;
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

  const useOperation = (): boolean => {
    // Toujours retourner true car les opérations sont illimitées
    return true;
  };

  const canExport = (): boolean => {
    // Toujours retourner true car les opérations sont illimitées
    return true;
  };

  const canUsePremiumTemplates = (): boolean => {
    // Toujours retourner true
    return true;
  };

  const operationsRemaining = (): number => {
    // Toujours retourner une valeur positive
    return 999999;
  };

  const resetOperations = () => {
    // Pas besoin de réinitialiser car illimité
    const newPlan = { ...userPlan, operationsUsed: 0 };
    setUserPlan(newPlan);
  };

  const getTimeUntilReset = (): string => {
    // Pas d'expiration
    return 'Jamais';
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
        operationsUsed: userPlan.operationsUsed,
        operationsLimit: userPlan.operationsLimit,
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
