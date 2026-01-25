import { motion } from 'framer-motion';
import { Zap, Palette, Globe, Download, Lock, Sparkles } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: 'Ultra-rapide',
      description: 'Créez des bannières professionnelles en moins d\'une minute'
    },
    {
      icon: Palette,
      title: 'Designs modernes',
      description: 'Accédez à des centaines de modèles et combinaisons de couleurs'
    },
    {
      icon: Globe,
      title: 'Multi-plateforme',
      description: 'Optimisé pour LinkedIn, Facebook, Twitter/X et bien d\'autres'
    },
    {
      icon: Download,
      title: 'Export HD',
      description: 'Téléchargez vos bannières en haute résolution sans filigrane'
    },
    {
      icon: Lock,
      title: 'Pas d\'inscription',
      description: 'Accès gratuit sans créer de compte ou fournir vos données'
    },
    {
      icon: Sparkles,
      title: 'Assistance IA',
      description: 'Obtenez des suggestions intelligentes pour optimiser votre bannière'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pourquoi choisir BannerCraft?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des outils puissants conçus pour les créateurs, freelancers et entreprises
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 group-hover:from-blue-200 group-hover:to-purple-200 transition mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
