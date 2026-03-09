export type Plan = 'free';

export interface UserPlan {
  plan: string;
  operationsLimit: number;
  operationsUsed: number;
  isPremiumTemplates: boolean;
  isHighResExport: boolean;
  isWatermarkRemoved: boolean;
  expiresAt: string | null;
}

export interface PricingPlan {
  id: Plan;
  name: string;
  price: number;
  currency: string;
  period: string;
  operations: number;
  features: Array<{ text: string; included: boolean }>;
  description: string;
}

export const PRICING_PLANS: Record<Plan, PricingPlan> = {
  free: {
    id: 'free',
    name: 'Plan Gratuit Illimité',
    price: 0,
    currency: 'FCFA',
    period: 'pour toujours',
    operations: 999999,
    description: 'Créez des bannières sans limite',
    features: [
      { text: 'Bannières illimitées', included: true },
      { text: 'Tous les modèles', included: true },
      { text: 'Export PNG + JPG + SVG', included: true },
      { text: 'Sans filigrane', included: true },
      { text: 'Export haute résolution 4K', included: true },
      { text: 'Toutes les fonctionnalités', included: true },
      { text: 'Pas de limite d\'utilisation', included: true },
      { text: 'Support communautaire', included: true }
    ]
  }
};

export const getDefaultUserPlan = (): UserPlan => ({
  plan: 'free',
  operationsLimit: 999999,
  operationsUsed: 0,
  isPremiumTemplates: true,
  isHighResExport: true,
  isWatermarkRemoved: true,
  expiresAt: null
});
