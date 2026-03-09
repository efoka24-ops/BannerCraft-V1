import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, Check, X } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { Link } from 'react-router-dom';

const PRICING_PLANS_BASE44 = [
  {
    id: 'gratuit',
    name: 'Plan Gratuit',
    price: 0,
    currency: 'FCFA',
    description: 'Créez sans limites, 100% gratuit',
    features: [
      { name: 'Bannières illimitées', included: true },
      { name: 'Modèles de base et premium', included: true },
      { name: 'Téléchargement PNG + JPG + SVG', included: true },
      { name: 'Export HD 4K', included: true },
      { name: 'Sans filigrane', included: true },
      { name: 'Toutes les fonctionnalités', included: true },
      { name: 'Pas de limite d\'utilisation', included: true },
      { name: 'Pour toujours', included: true },
    ],
    icon: Sparkles,
    highlighted: true,
  },
];

export default function Pricing() {
  const { userPlan, setUserPlan } = useUser();

  useEffect(() => {
    // Set user plan to free (unlimited) by default
    if (userPlan.operationsLimit !== 999999) {
      const updatedPlan = {
        plan: 'free',
        operationsLimit: 999999,
        operationsUsed: 0,
        isPremiumTemplates: true,
        isHighResExport: true,
        isWatermarkRemoved: true,
        expiresAt: null,
      };
      setUserPlan(updatedPlan);
    }
  }, []);

  const handleSelectPlan = () => {
    const updatedPlan = {
      plan: 'free',
      operationsLimit: 999999,
      operationsUsed: 0,
      isPremiumTemplates: true,
      isHighResExport: true,
      isWatermarkRemoved: true,
      expiresAt: null,
    };
    setUserPlan(updatedPlan);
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
            BannerCraft - 100% Gratuit
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Créez des bannières professionnelles sans aucune limite ni frais cachés
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="flex justify-center mb-16">
          {PRICING_PLANS_BASE44.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl transition-all duration-300 w-full max-w-md ring-2 ring-purple-500 scale-100 shadow-2xl shadow-purple-500/20 bg-gradient-to-br from-slate-800 to-slate-900 p-8 hover:shadow-xl hover:shadow-purple-500/10`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Actif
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
                    <span className="text-5xl font-bold text-white">
                      {plan.price.toLocaleString('fr-FR')}
                    </span>
                    <span className="text-slate-400">{plan.currency}</span>
                  </div>
                  <p className="text-slate-500 text-sm mt-2">pour toujours</p>
                </div>

                <Link to="/editor">
                  <Button
                    onClick={handleSelectPlan}
                    className="w-full mb-8 bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                  >
                    Commencer à créer →
                  </Button>
                </Link>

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
                Pourquoi BannerCraft est gratuit ?
              </h3>
              <p className="text-slate-400">
                Nous avons décidé de rendre BannerCraft complètement gratuit et sans limites pour donner à tous l'accès aux meilleures outils de création de bannières.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Y a-t-il une limite d'utilisation ?
              </h3>
              <p className="text-slate-400">
                Non ! Vous pouvez créer autant de bannières que vous le souhaitez, sans limite, sans paiement, sans inscription obligatoire.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Quels formats d'export sont disponibles ?
              </h3>
              <p className="text-slate-400">
                Vous avez accès à tous les formats : PNG, JPG, SVG et export en 4K haute résolution pour une utilisation professionnelle.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Comment puis-je commencer ?
              </h3>
              <p className="text-slate-400">
                C'est très simple ! Cliquez sur le bouton "Commencer à créer" pour accéder à l'éditeur et commencez à concevoir vos bannières immédiatement.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
