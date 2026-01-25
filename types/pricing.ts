export type Plan = 'gratuit' | 'premium' | 'entreprise' | 'free' | 'starter' | 'pro' | 'unlimited';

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
    name: 'Gratuit',
    price: 0,
    currency: 'FCFA',
    period: 'pour toujours',
    operations: 2,
    description: 'Parfait pour commencer',
    features: [
      { text: 'Templates de base', included: true },
      { text: 'Export PNG standard', included: true },
      { text: 'LinkedIn, Facebook, Twitter', included: true },
      { text: 'Personnalisation couleurs', included: true },
      { text: 'Filigrane subtil', included: true },
      { text: 'Templates premium', included: false },
      { text: 'Export haute résolution', included: false },
      { text: 'Pas de filigrane', included: false }
    ]
  },
  starter: {
    id: 'starter',
    name: 'Starter',
    price: 500,
    currency: 'FCFA',
    period: '/mois',
    operations: 3,
    description: 'Pour les petits projets',
    features: [
      { text: '3 opérations par mois', included: true },
      { text: 'Templates de base', included: true },
      { text: 'Export PNG standard', included: true },
      { text: 'LinkedIn, Facebook, Twitter', included: true },
      { text: 'Personnalisation couleurs', included: true },
      { text: 'Templates premium', included: false },
      { text: 'Export haute résolution', included: false },
      { text: 'Filigrane subtil', included: true }
    ]
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 1500,
    currency: 'FCFA',
    period: '/mois',
    operations: 4,
    description: 'Pour les professionnels',
    features: [
      { text: '4 opérations par mois', included: true },
      { text: 'Tous les templates', included: true },
      { text: 'Export PNG haute résolution', included: true },
      { text: 'LinkedIn, Facebook, Twitter', included: true },
      { text: 'Personnalisation avancée', included: true },
      { text: 'Sans filigrane', included: true },
      { text: 'Support prioritaire', included: false },
      { text: 'Nouvelles fonctionnalités en avant-première', included: false }
    ]
  },
  unlimited: {
    id: 'unlimited',
    name: 'Illimité',
    price: 5000,
    currency: 'FCFA',
    period: '/mois',
    operations: 999999,
    description: 'Accès complet sans limites',
    features: [
      { text: 'Opérations illimitées', included: true },
      { text: 'Tous les templates', included: true },
      { text: 'Export PNG haute résolution', included: true },
      { text: 'LinkedIn, Facebook, Twitter', included: true },
      { text: 'Personnalisation avancée', included: true },
      { text: 'Sans filigrane', included: true },
      { text: 'Support prioritaire', included: true },
      { text: 'Nouvelles fonctionnalités en avant-première', included: true }
    ]
  }
};

export const getDefaultUserPlan = (): UserPlan => ({
  plan: 'free',
  operationsLimit: PRICING_PLANS.free.operations,
  operationsUsed: 0,
  isPremiumTemplates: false,
  isHighResExport: false,
  isWatermarkRemoved: false,
  expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
});
