import React from 'react';
import { motion } from 'framer-motion';

export default function DomainSelector() {
  const domains = [
    { emoji: '📱', title: 'Tech & Software', description: 'Pour les startups et éditeurs logiciels' },
    { emoji: '💼', title: 'Finance', description: 'Services financiers et investissement' },
    { emoji: '🏥', title: 'Santé', description: 'Cliniques, pharmacies et wellness' },
    { emoji: '🛍️', title: 'E-commerce', description: 'Boutiques en ligne et produits' },
    { emoji: '🎨', title: 'Créatif', description: 'Agences, designers et artistes' },
    { emoji: '📚', title: 'Éducation', description: 'Écoles, cours et formation' },
    { emoji: '🍔', title: 'Restauration', description: 'Restaurants et services alimentaires' },
    { emoji: '🏢', title: 'Consultation', description: 'Consultants et experts' },
    { emoji: '✈️', title: 'Voyage', description: 'Agences de voyage et tourisme' },
    { emoji: '💪', title: 'Fitness', description: 'Gyms et coaching sportif' }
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
            Pour tous les domaines
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Que vous soyez freelancer, entreprise ou créatif, trouvez les outils parfaits pour votre secteur
          </p>
        </motion.div>

        {/* Domains Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {domains.map((domain, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (index % 5) * 0.05 }}
              whileHover={{ scale: 1.05, translateY: -4 }}
              className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 hover:border-blue-300 p-6 text-left transition-all duration-300 hover:shadow-lg"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                <div className="text-3xl mb-2">{domain.emoji}</div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">
                  {domain.title}
                </h3>
                <p className="text-xs text-gray-600 leading-snug">
                  {domain.description}
                </p>
              </div>

              {/* Hover indicator */}
              <div className="absolute right-3 bottom-3 w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
