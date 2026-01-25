import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useUserContext } from '@/contexts/UserContext';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Linkedin, 
  Facebook, 
  Twitter, 
  Crown, 
  ArrowRight,
  Sparkles,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FilterBar from '@/components/templates/FilterBar';
import { TEMPLATES, PROFESSIONS, STYLES, SITUATIONS } from '@/components/templates/templateConstants';

const templates = TEMPLATES;

const platformIcons = {
  linkedin: Linkedin,
  facebook: Facebook,
  twitter: Twitter
};

const platformSizes = {
  linkedin: { width: 396, height: 99 },
  facebook: { width: 328, height: 125 },
  twitter: { width: 300, height: 100 }
};

export default function Templates() {
  const navigate = useNavigate();
  const { userPlan, canUsePremiumTemplates } = useUserContext();
  const [activeFilter, setActiveFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('all');
  
  const [professionFilter, setProfessionFilter] = useState('all');
  const [styleFilter, setStyleFilter] = useState('all');
  const [situationFilter, setSituationFilter] = useState('all');

  const filteredTemplates = templates.filter(t => {
    const categoryMatch = activeFilter === 'all' || 
      (activeFilter === 'free' && !t.isPremium) ||
      (activeFilter === 'premium' && t.isPremium);
    
    const platformMatch = platformFilter === 'all' || t.platform === platformFilter;
    const professionMatch = professionFilter === 'all' || t.profession === professionFilter;
    const styleMatch = styleFilter === 'all' || t.style === styleFilter;
    const situationMatch = situationFilter === 'all' || t.situation === situationFilter;
    
    return categoryMatch && platformMatch && professionMatch && styleMatch && situationMatch;
  });

  const handleTemplateClick = (template: typeof templates[0]) => {
    if (template.isPremium && !canUsePremiumTemplates()) {
      navigate(createPageUrl('Pricing'));
      return;
    }
    navigate(createPageUrl('Editor'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-violet-50/30 py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 rounded-full text-sm font-medium text-violet-700 mb-6">
            <Sparkles className="w-4 h-4" />
            Galerie de Templates
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight">
            Choisissez votre style
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Des templates professionnels pour chaque occasion
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6 mb-12"
        >
          {/* License and Platform filters */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Tabs value={activeFilter} onValueChange={setActiveFilter}>
              <TabsList className="bg-white/80 backdrop-blur-sm p-1 rounded-full shadow-sm border border-gray-100">
                <TabsTrigger value="all" className="rounded-full px-6">Tous</TabsTrigger>
                <TabsTrigger value="free" className="rounded-full px-6">Gratuits</TabsTrigger>
                <TabsTrigger value="premium" className="rounded-full px-6">Premium</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="hidden sm:block w-px h-8 bg-gray-200" />

            <Tabs value={platformFilter} onValueChange={setPlatformFilter}>
              <TabsList className="bg-white/80 backdrop-blur-sm p-1 rounded-full shadow-sm border border-gray-100">
                <TabsTrigger value="all" className="rounded-full px-4">Toutes</TabsTrigger>
                <TabsTrigger value="linkedin" className="rounded-full px-4">
                  <Linkedin className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="facebook" className="rounded-full px-4">
                  <Facebook className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="twitter" className="rounded-full px-4">
                  <Twitter className="w-4 h-4" />
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Profession, Style, Situation filters */}
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-100">
            <FilterBar
              professionFilter={professionFilter}
              setProfessionFilter={setProfessionFilter}
              styleFilter={styleFilter}
              setStyleFilter={setStyleFilter}
              situationFilter={situationFilter}
              setSituationFilter={setSituationFilter}
            />
          </div>
        </motion.div>

        {/* Templates grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredTemplates.map((template, index) => {
              const PlatformIcon = platformIcons[template.platform];
              const size = platformSizes[template.platform];
              const professionLabel = PROFESSIONS.find(p => p.id === template.profession)?.label || '';
              const styleLabel = STYLES.find(s => s.id === template.style)?.label || '';
              const situationLabel = SITUATIONS.find(sit => sit.id === template.situation)?.label || '';
              
              return (
                <motion.div
                  key={template.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-100/50 transition-all duration-300"
                >
                  {/* Preview */}
                  <div className="relative p-4 bg-gray-50">
                    <div 
                      className="w-full rounded-lg overflow-hidden shadow-md"
                      style={{ 
                        background: template.gradient,
                        aspectRatio: `${size.width}/${size.height}`
                      }}
                    >
                      <div className="h-full flex flex-col justify-center px-6">
                        <div className="w-12 h-0.5 bg-white/50 rounded-full mb-2" />
                        <div className="w-24 h-3 bg-white/30 rounded mb-1" />
                        <div className="w-16 h-2 bg-white/20 rounded" />
                      </div>
                    </div>
                    
                    {/* Premium badge */}
                    {template.isPremium && (
                      <div className="absolute top-6 right-6">
                        <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0 shadow-lg">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900">{template.name}</h3>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-3 mb-4">
                      <Badge variant="secondary" className="text-xs">
                        {professionLabel}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {styleLabel}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {situationLabel}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <PlatformIcon className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-500 capitalize">{template.platform}</span>
                      </div>
                      
                      <Button 
                        size="sm"
                        onClick={() => handleTemplateClick(template)}
                        variant={template.isPremium && !canUsePremiumTemplates() ? "outline" : "default"}
                        className={`rounded-full text-white ${!template.isPremium && 'bg-gray-900 hover:bg-gray-800'} ${template.isPremium && !canUsePremiumTemplates() && 'border-amber-500 text-amber-500 hover:bg-amber-50'}`}
                      >
                        {template.isPremium && !canUsePremiumTemplates() ? (
                          <>
                            <Lock className="w-4 h-4 mr-1" />
                            Déverrouiller
                          </>
                        ) : (
                          <>
                            {template.isPremium ? 'Premium' : 'Utiliser'}
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredTemplates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-500 text-lg">Aucun template trouvé avec ces filtres</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
