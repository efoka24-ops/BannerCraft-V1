import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Zap, Rocket, Crown, Sparkles, Check, X } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { Payment } from '@/components/payment/Payment';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const PRICING_PLANS_BASE44 = [
  {
    id: 'gratuit',
    name: 'Gratuit',
    price: 0,
    currency: 'FCFA',
    description: 'Parfait pour commencer',
    features: [
      { name: 'Bannières illimitées', included: true },
      { name: 'Modèles de base', included: true },
      { name: 'Téléchargement en PNG', included: true },
      { name: 'Filigrane BannerCraft', included: true },
      { name: 'Support prioritaire', included: false },
      { name: 'Modèles premium', included: false },
      { name: 'Export HD 4K', included: false },
    ],
    icon: Sparkles,
    highlighted: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 5900,
    currency: 'FCFA',
    description: 'Pour les créateurs',
    features: [
      { name: 'Bannières illimitées', included: true },
      { name: 'Tous les modèles', included: true },
      { name: 'Export PNG + JPG', included: true },
      { name: 'Pas de filigrane', included: true },
      { name: 'Support prioritaire', included: true },
      { name: 'Modèles premium', included: true },
      { name: 'Export HD 4K', included: false },
    ],
    icon: Rocket,
    highlighted: true,
  },
  {
    id: 'entreprise',
    name: 'Entreprise',
    price: 32000,
    currency: 'FCFA',
    description: 'Pour les professionnels',
    features: [
      { name: 'Bannières illimitées', included: true },
      { name: 'Tous les modèles', included: true },
      { name: 'Export PNG + JPG + SVG', included: true },
      { name: 'Pas de filigrane', included: true },
      { name: 'Support 24/7', included: true },
      { name: 'Modèles premium', included: true },
      { name: 'Export HD 4K', included: true },
    ],
    icon: Crown,
    highlighted: false,
  },
];

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const { userPlan, setUserPlan } = useUser();
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('payment');

    if (status === 'success') {
      const planId = params.get('plan') as string | null;
      if (planId && ['gratuit', 'premium', 'entreprise'].includes(planId)) {
        const plan = PRICING_PLANS_BASE44.find((p) => p.id === planId);
        if (plan) {
          const updatedPlan = {
            plan: planId,
            operationsLimit: planId === 'gratuit' ? 5 : planId === 'premium' ? 50 : 999999,
            operationsUsed: 0,
            isPremiumTemplates: planId !== 'gratuit',
            isHighResExport: planId === 'entreprise',
            isWatermarkRemoved: planId !== 'gratuit',
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          };
          setUserPlan(updatedPlan);
        }
      }
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [setUserPlan]);

  const handleSelectPlan = (planId: string) => {
    if (planId === 'gratuit') {
      const updatedPlan = {
        plan: 'gratuit',
        operationsLimit: 5,
        operationsUsed: 0,
        isPremiumTemplates: false,
        isHighResExport: false,
        isWatermarkRemoved: false,
        expiresAt: null,
      };
      setUserPlan(updatedPlan);
    } else {
      setSelectedPlan(planId);
      setShowPaymentDialog(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Plans de tarification
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Choisissez le plan parfait pour vos besoins créatifs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-6 mb-16">
          {PRICING_PLANS_BASE44.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl transition-all duration-300 ${
                  plan.highlighted
                    ? 'ring-2 ring-purple-500 scale-105 shadow-2xl shadow-purple-500/20'
                    : 'ring-1 ring-slate-700'
                } bg-gradient-to-br from-slate-800 to-slate-900 p-8 hover:shadow-xl hover:shadow-purple-500/10`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Populaire
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-8 h-8 text-purple-400" />
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                </div>

                <p className="text-slate-400 mb-6">{plan.description}</p>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">
                      {plan.price.toLocaleString('fr-FR')}
                    </span>
                    <span className="text-slate-400">{plan.currency}</span>
                  </div>
                  <p className="text-slate-500 text-sm mt-2">par mois</p>
                </div>

                <Button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full mb-8 ${
                    plan.highlighted
                      ? 'bg-purple-600 hover:bg-purple-700 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  {userPlan.plan === plan.id ? 'Plan actuel' : 'Choisir ce plan'}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-slate-500 flex-shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included ? 'text-slate-200' : 'text-slate-500'
                        }`}
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 ring-1 ring-slate-700"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Questions fréquentes</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Puis-je changer de plan ?
              </h3>
              <p className="text-slate-400">
                Oui, vous pouvez mettre à niveau ou passer à un niveau inférieur à tout moment. Les modifications prendront effet immédiatement.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Quel est le délai d'expiration du plan ?
              </h3>
              <p className="text-slate-400">
                Vos plans premium expirent 30 jours après l'achat et doivent être renouvelés pour continuer à bénéficier des avantages.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Y a-t-il une garantie de remboursement ?
              </h3>
              <p className="text-slate-400">
                Oui, nous offrons une garantie de remboursement de 7 jours si vous n'êtes pas satisfait.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Paiement sécurisé</DialogTitle>
            <DialogDescription>
              Complétez votre paiement via CamPay (MTN ou Orange)
            </DialogDescription>
          </DialogHeader>
          {selectedPlan && <Payment planId={selectedPlan} onSuccess={() => setShowPaymentDialog(false)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
