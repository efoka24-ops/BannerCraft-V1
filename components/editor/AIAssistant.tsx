import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIAssistant({ settings, onApply }) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState(null);
  const [error, setError] = useState('');

  const generateSuggestions = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Simulate AI suggestions (in production, call base44 LLM)
      await new Promise(resolve => setTimeout(resolve, 1500));

      const suggestions = {
        optimized: {
          headline: 'Transformez Votre Présence Professionnelle',
          tagline: 'Expert en stratégie digitale | 10+ ans d\'expérience',
          layout: 'center',
          fontSize: 'large',
          showAccent: true
        },
        palettes: [
          {
            name: 'Professionnel Moderne',
            gradientFrom: '#667eea',
            gradientTo: '#764ba2',
            textColor: '#ffffff',
            accentColor: '#fbbf24'
          },
          {
            name: 'Élégant Minimaliste',
            gradientFrom: '#1f2937',
            gradientTo: '#374151',
            textColor: '#ffffff',
            accentColor: '#60a5fa'
          },
          {
            name: 'Vibrant Dynamique',
            gradientFrom: '#ec4899',
            gradientTo: '#f97316',
            textColor: '#ffffff',
            accentColor: '#fbbf24'
          }
        ]
      };

      setSuggestions(suggestions);
    } catch (err) {
      setError('Erreur lors de la génération des suggestions');
    }
    
    setLoading(false);
  };

  const applyOptimization = () => {
    if (suggestions?.optimized) {
      onApply(suggestions.optimized);
      setSuggestions(null);
    }
  };

  const applyPalette = (palette) => {
    onApply({
      gradientFrom: palette.gradientFrom,
      gradientTo: palette.gradientTo,
      textColor: palette.textColor,
      accentColor: palette.accentColor
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <Card className="border-violet-200 bg-gradient-to-br from-violet-50/50 to-purple-50/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-600" />
            Assistant IA
          </CardTitle>
          <CardDescription>
            Optimisez votre bannière avec l'intelligence artificielle
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!suggestions ? (
            <Button
              onClick={generateSuggestions}
              disabled={loading}
              className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Générer des suggestions
                </>
              )}
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Optimizations */}
              <div>
                <h4 className="font-semibold text-sm text-gray-900 mb-3">
                  Optimisations suggérées
                </h4>
                <div className="bg-white rounded-lg p-3 space-y-2 mb-3 border border-violet-100">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Titre:</span> {suggestions.optimized.headline}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Sous-titre:</span> {suggestions.optimized.tagline}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Layout:</span> {suggestions.optimized.layout}
                  </p>
                </div>
                <Button
                  onClick={applyOptimization}
                  variant="outline"
                  className="w-full text-sm"
                >
                  <RefreshCw className="w-3 h-3 mr-2" />
                  Appliquer
                </Button>
              </div>

              {/* Color Palettes */}
              <div>
                <h4 className="font-semibold text-sm text-gray-900 mb-3">
                  Palettes de couleurs
                </h4>
                <div className="space-y-2">
                  {suggestions.palettes.map((palette, idx) => (
                    <button
                      key={idx}
                      onClick={() => applyPalette(palette)}
                      className="w-full text-left"
                    >
                      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 border border-gray-100 transition-colors">
                        <div
                          className="w-12 h-12 rounded-md shadow-sm"
                          style={{
                            background: `linear-gradient(135deg, ${palette.gradientFrom} 0%, ${palette.gradientTo} 100%)`
                          }}
                        />
                        <span className="text-sm font-medium text-gray-700">
                          {palette.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => setSuggestions(null)}
                variant="ghost"
                className="w-full text-sm"
              >
                Fermer
              </Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
