import { motion } from 'framer-motion';
import { Linkedin, Facebook, Twitter } from 'lucide-react';

export default function PlatformsSection() {
  const platforms = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      dimensions: '1584 × 396 px',
      ratio: '4:1',
      color: 'from-blue-600 to-blue-700',
      description: 'Bannière de profil professionnelle'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      dimensions: '820 × 312 px',
      ratio: '2.63:1',
      color: 'from-blue-500 to-blue-600',
      description: 'Couverture de page d\'entreprise'
    },
    {
      name: 'Twitter/X',
      icon: Twitter,
      dimensions: '1500 × 500 px',
      ratio: '3:1',
      color: 'from-gray-900 to-gray-700',
      description: 'En-tête de profil'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Optimisé pour vos réseaux
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Créez des bannières aux dimensions exactes pour chaque plateforme
          </p>
        </motion.div>

        {/* Platforms Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {platforms.map((platform, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 hover:border-blue-300 transition-all duration-300"
            >
              {/* Background gradient preview */}
              <div className={`h-32 bg-gradient-to-br ${platform.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <platform.icon className="w-16 h-16 text-white/80 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {platform.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {platform.description}
                </p>

                <div className="space-y-2 bg-gray-50 rounded-lg p-3">
                  <div className="text-sm">
                    <span className="text-gray-600">Dimensions: </span>
                    <span className="font-semibold text-gray-900">{platform.dimensions}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Ratio: </span>
                    <span className="font-semibold text-gray-900">{platform.ratio}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
