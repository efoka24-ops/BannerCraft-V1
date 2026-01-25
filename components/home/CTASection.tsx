import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">Gratuit, rapide et facile</span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Prêt à créer
            <br />
            <span className="text-white/90">votre prochaine bannière?</span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Aucune inscription requise. Aucune limite. Commencez à créer dès maintenant.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <motion.a
              href="/editor"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:shadow-2xl transition-all duration-300"
            >
              Commencer la création
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </motion.a>

            <motion.a
              href="/templates"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/30 hover:bg-white/30 transition-all duration-300"
            >
              Voir les modèles
            </motion.a>
          </div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-8 pt-8 text-white/80 text-sm"
          >
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>100% gratuit</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>Pas de compte requis</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>Sans pub</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
