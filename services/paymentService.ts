import type { Plan } from '@/types/pricing';

// CamPay API credentials
const CAMPAY_API_BASE = 'https://demo.campay.net/api';
const CAMPAY_DEMO_USERNAME = 'b-8OfojjDf35sqwli92G2t_EU4s7Oxxbp0wEWvX_ITTUUsIkSLiQWo7c_jG0ok8E59EM8A5OXVQ-Y1FeTtTRnw';
const CAMPAY_DEMO_PASSWORD = 'hFOs7Ibg0yyN0fsDq8CFvI2QRZHmGgUMObyetKli0N07uZ8eq9d3Gr2GfjsQjvP9m5YtmQk7asBefJdNgwBzTg';

// API Backend URL (à configurer)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export interface PaymentRequest {
  planId: Plan;
  email: string;
  phone: string; // CamPay requires phone number
  amount: number;
  userId?: string;
}

export interface PaymentResponse {
  success: boolean;
  message: string;
  transactionId?: string;
  reference?: string;
}

// Obtenir le prix pour un plan
export const getPriceForPlan = (plan: Plan): number => {
  const prices: Record<Plan, number> = {
    free: 0,
    starter: 500,
    pro: 1500,
    unlimited: 5000,
  };
  return prices[plan];
};

// Obtenir le nombre d'opérations pour un plan
export const getOperationsForPlan = (plan: Plan): number => {
  const operations: Record<Plan, number> = {
    free: 2,
    starter: 3,
    pro: 4,
    unlimited: 999999,
  };
  return operations[plan];
};

// Envoyer une demande de paiement au backend
export const initiatePayment = async (
  planId: Plan,
  email: string,
  phone: string,
  userId?: string
): Promise<PaymentResponse> => {
  if (planId === 'free') {
    throw new Error('Le plan gratuit ne nécessite pas de paiement');
  }

  // Validate phone format
  if (!phone.match(/^237\d{8,9}$/)) {
    throw new Error('Numéro de téléphone invalide. Doit commencer par 237 et avoir 8-9 chiffres après.');
  }

  try {
    const response = await fetch(`${API_BASE_URL}/payment/initiate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        planId,
        email,
        phone,
        userId: userId || `user-${Date.now()}`,
        amount: getPriceForPlan(planId),
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Payment initiation error:', error);
    throw new Error('Impossible d\'initier le paiement. Veuillez réessayer.');
  }
};

// Vérifier l'état d'une transaction
export const checkTransactionStatus = async (transactionId: string): Promise<any> => {
  try {
    const response = await fetch(`${API_BASE_URL}/payment/status/${transactionId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Impossible de vérifier le statut');
    }

    return await response.json();
  } catch (error) {
    console.error('Status check error:', error);
    throw error;
  }
};

// Formatage du prix pour l'affichage
export const formatPrice = (price: number): string => {
  return price.toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'XOF', // FCFA (XAF is the ISO code, XOF is for West African CFA franc)
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};

// Simuler un paiement (pour développement)
export const simulatePayment = async (
  planId: Plan,
  email: string
): Promise<PaymentResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: `Paiement simulé pour ${planId}`,
        transactionId: `sim-${Date.now()}`,
      });
    }, 1000);
  });
};
