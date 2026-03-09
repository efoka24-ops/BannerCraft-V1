import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Loader2, ArrowLeft, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLATFORM_SIZES } from '@/utils';
import { motion } from 'framer-motion';
import BannerCanvas from '@/components/banner/BannerCanvas';
import EditorControls from '@/components/banner/EditorControls';
import AIAssistant from '@/components/editor/AIAssistant';
import html2canvas from 'html2canvas';
import type { EditorSettings } from '@/types';

export default function Editor() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const [settings, setSettings] = useState<EditorSettings>({
    platform: 'linkedin',
    headline: 'Votre Titre Ici',
    tagline: 'Expert en marketing digital | Créateur de contenu',
    textColor: '#ffffff',
    accentColor: '#8b5cf6',
    backgroundColor: '#1a1a2e',
    gradientFrom: '#667eea',
    gradientTo: '#764ba2',
    backgroundType: 'gradient',
    backgroundImage: '',
    layout: 'left',
    showAccent: true,
    fontSize: 'medium',
    taglineSize: 1,
    imageScale: 100,
    imageOffsetX: 0,
    imageOffsetY: 0
  });

  const handleExport = async () => {
    if (!canvasRef.current) return;

    setIsExporting(true);
    try {
      const size = PLATFORM_SIZES[settings.platform as keyof typeof PLATFORM_SIZES] || PLATFORM_SIZES.linkedin;
      
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: null,
        width: size.width,
        height: size.height,
        scale: 2,
      });

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `banner-${settings.platform}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/90 backdrop-blur border-b border-slate-700 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Retour</span>
          </Link>

          <h1 className="text-xl font-bold text-white">Éditeur de Bannière</h1>

          <Button
            onClick={handleExport}
            disabled={isExporting}
            className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Export...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Exporter
              </>
            )}
          </Button>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Editor Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-slate-800/80 rounded-xl border border-slate-700 p-6">
              <EditorControls settings={settings} onChange={setSettings} />
            </div>
          </motion.div>

          {/* Canvas and Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Preview */}
            <div className="bg-slate-800/80 rounded-xl border border-slate-700 p-6">
              <h2 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wide">Aperçu</h2>
              <div ref={canvasRef} className="rounded-lg overflow-hidden shadow-2xl">
                <BannerCanvas
                  platform={settings.platform}
                  headline={settings.headline}
                  tagline={settings.tagline}
                  textColor={settings.textColor}
                  accentColor={settings.accentColor}
                  backgroundColor={settings.backgroundColor}
                  gradientFrom={settings.gradientFrom}
                  gradientTo={settings.gradientTo}
                  backgroundType={settings.backgroundType}
                  backgroundImage={settings.backgroundImage}
                  imageScale={settings.imageScale}
                  imageOffsetX={settings.imageOffsetX}
                  imageOffsetY={settings.imageOffsetY}
                  layout={settings.layout}
                  showAccent={settings.showAccent}
                  fontSize={settings.fontSize}
                  taglineSize={settings.taglineSize}
                />
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4"
              >
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-blue-400">Astuce</p>
                    <p className="text-sm text-blue-300/80 mt-1">
                      Utilisez les contrôles à gauche pour personnaliser votre bannière
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-green-500/10 border border-green-500/20 rounded-lg p-4"
              >
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-green-400">Illimité</p>
                    <p className="text-sm text-green-300/80 mt-1">
                      Créez autant de bannières que vous le souhaitez, sans limite
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* AI Assistant */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <AIAssistant 
              settings={settings}
              onApply={(updates: Partial<EditorSettings>) => setSettings({...settings, ...updates})}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
