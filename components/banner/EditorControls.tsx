import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';

const PRESET_GRADIENTS = [
  { from: '#667eea', to: '#764ba2', name: 'Sunset' },
  { from: '#f093fb', to: '#f5576c', name: 'Cherry' },
  { from: '#4facfe', to: '#00f2fe', name: 'Ocean' },
  { from: '#43e97b', to: '#38f9d7', name: 'Mint' },
  { from: '#fa709a', to: '#fee140', name: 'Warm' },
  { from: '#30cfd0', to: '#330867', name: 'Deep' },
  { from: '#a8edea', to: '#fed6e3', name: 'Pastel' },
  { from: '#ff9a56', to: '#ff6a88', name: 'Coral' }
];

const PRESET_COLORS = [
  '#ffffff', '#000000', '#667eea', '#764ba2',
  '#f093fb', '#f5576c', '#4facfe', '#00f2fe',
  '#43e97b', '#38f9d7', '#fa709a', '#fee140'
];

interface EditorControlsProps {
  settings: any;
  onChange: (settings: any) => void;
}

export default function EditorControls({ settings, onChange }: EditorControlsProps) {
  const handleChange = (field: string, value: any) => {
    onChange({ ...settings, [field]: value });
  };

  return (
    <Tabs defaultValue="text" className="w-full">
      <TabsList className="grid w-full grid-cols-4 bg-slate-700 border border-slate-600 h-auto p-3 gap-1 rounded-lg">
        <TabsTrigger value="text" className="text-white data-[state=active]:bg-slate-600 text-xs py-3 px-1.5 rounded-md font-medium whitespace-nowrap">Texte</TabsTrigger>
        <TabsTrigger value="background" className="text-white data-[state=active]:bg-slate-600 text-xs py-3 px-1.5 rounded-md font-medium whitespace-nowrap">Fond</TabsTrigger>
        <TabsTrigger value="layout" className="text-white data-[state=active]:bg-slate-600 text-xs py-3 px-1.5 rounded-md font-medium whitespace-nowrap">Mise</TabsTrigger>
        <TabsTrigger value="platform" className="text-white data-[state=active]:bg-slate-600 text-xs py-3 px-1.5 rounded-md font-medium whitespace-nowrap">Plate</TabsTrigger>
      </TabsList>

      <TabsContent value="text" className="space-y-6 mt-6">
        <div className="space-y-3">
          <Label htmlFor="headline" className="text-white font-semibold">Titre</Label>
          <Input
            id="headline"
            value={settings.headline}
            onChange={(e) => handleChange('headline', e.target.value)}
            placeholder="Votre titre ici"
            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="tagline" className="text-white font-semibold">Sous-titre</Label>
          <Input
            id="tagline"
            value={settings.tagline}
            onChange={(e) => handleChange('tagline', e.target.value)}
            placeholder="Votre sous-titre professionnel"
            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="taglineSize" className="text-white font-semibold">
            Taille du sous-titre: {(settings.taglineSize || 1).toFixed(1)}x
          </Label>
          <input
            id="taglineSize"
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={settings.taglineSize || 1}
            onChange={(e) => handleChange('taglineSize', parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
          <div className="flex justify-between text-xs text-slate-400">
            <span>0.5x</span>
            <span>1x</span>
            <span>2x</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="fontSize" className="text-white font-semibold">Taille de police</Label>
          <Select value={settings.fontSize} onValueChange={(value) => handleChange('fontSize', value)}>
            <SelectTrigger id="fontSize" className="bg-slate-700 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="small" className="text-white">Petit</SelectItem>
              <SelectItem value="medium" className="text-white">Moyen</SelectItem>
              <SelectItem value="large" className="text-white">Grand</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label htmlFor="textColor" className="text-white font-semibold">Couleur du texte</Label>
          <div className="flex flex-wrap gap-2">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => handleChange('textColor', color)}
                className={`w-10 h-10 rounded-lg border-2 transition ${
                  settings.textColor === color ? 'border-gray-800' : 'border-gray-200'
                }`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <input
              id="textColor"
              type="color"
              value={settings.textColor}
              onChange={(e) => handleChange('textColor', e.target.value)}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <span className="text-sm text-gray-500">{settings.textColor}</span>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="background" className="space-y-6 mt-6">
        <div className="space-y-3">
          <Label htmlFor="bgType" className="text-white font-semibold">Type de fond</Label>
          <Select value={settings.backgroundType} onValueChange={(value) => handleChange('backgroundType', value)}>
            <SelectTrigger id="bgType" className="bg-slate-700 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="gradient" className="text-white">Dégradé</SelectItem>
              <SelectItem value="solid" className="text-white">Couleur unie</SelectItem>
              <SelectItem value="image" className="text-white">Image</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {settings.backgroundType === 'gradient' && (
          <>
            <div className="space-y-3">
              <Label className="text-white font-semibold text-sm">Dégradés prédéfinis</Label>
              <div className="grid grid-cols-4 gap-2">
                {PRESET_GRADIENTS.map((grad) => (
                  <button
                    key={grad.name}
                    onClick={() => {
                      handleChange('gradientFrom', grad.from);
                      handleChange('gradientTo', grad.to);
                    }}
                    className="p-3 rounded-lg border-2 border-gray-200 hover:border-gray-400 transition"
                    style={{
                      background: `linear-gradient(135deg, ${grad.from} 0%, ${grad.to} 100%)`
                    }}
                    title={grad.name}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <Label htmlFor="gradFrom" className="text-white font-semibold">Couleur de début</Label>
                <div className="flex items-center gap-3">
                  <input
                    id="gradFrom"
                    type="color"
                    value={settings.gradientFrom}
                    onChange={(e) => handleChange('gradientFrom', e.target.value)}
                    className="w-12 h-10 rounded cursor-pointer"
                  />
                  <span className="text-sm text-slate-300">{settings.gradientFrom}</span>
                </div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="gradTo" className="text-white font-semibold">Couleur de fin</Label>
                <div className="flex items-center gap-3">
                  <input
                    id="gradTo"
                    type="color"
                    value={settings.gradientTo}
                    onChange={(e) => handleChange('gradientTo', e.target.value)}
                    className="w-12 h-10 rounded cursor-pointer"
                  />
                  <span className="text-sm text-slate-300">{settings.gradientTo}</span>
                </div>
              </div>
            </div>
          </>
        )}

        {settings.backgroundType === 'solid' && (
          <>
            <div className="space-y-3">
              <Label className="text-white font-semibold text-sm">Couleurs prédéfinies</Label>
              <div className="flex flex-wrap gap-2">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleChange('backgroundColor', color)}
                    className={`w-10 h-10 rounded-lg border-2 transition ${
                      settings.backgroundColor === color ? 'border-gray-800' : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <Label htmlFor="customBgColor" className="text-white font-semibold">Couleur personnalisée</Label>
              <div className="flex items-center gap-3">
                <input
                  id="customBgColor"
                  type="color"
                  value={settings.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <span className="text-sm text-slate-300">{settings.backgroundColor}</span>
              </div>
            </div>
          </>
        )}

        {settings.backgroundType === 'image' && (
          <div className="space-y-3">
            <Label htmlFor="bgImage" className="text-white font-semibold">Choisir une image</Label>
            <input
              id="bgImage"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    handleChange('backgroundImage', event.target?.result as string);
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 text-white rounded-md cursor-pointer"
            />
            {settings.backgroundImage && (
              <div className="mt-3 rounded-lg overflow-hidden border border-slate-600">
                <img 
                  src={settings.backgroundImage} 
                  alt="Aperçu" 
                  className="w-full h-40 object-cover"
                />
              </div>
            )}
            
            {settings.backgroundImage && (
              <div className="space-y-4 mt-4 p-4 bg-slate-700 rounded-lg border border-slate-600">
                <Label className="text-white font-semibold block">Cadrage de l'image</Label>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label className="text-slate-300 text-sm">Zoom</Label>
                    <span className="text-slate-300 text-sm">{Math.round((settings.imageScale || 100))}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    step="10"
                    value={settings.imageScale || 100}
                    onChange={(e) => handleChange('imageScale', parseInt(e.target.value))}
                    className="w-full cursor-pointer accent-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label className="text-slate-300 text-sm">Position X</Label>
                    <span className="text-slate-300 text-sm">{settings.imageOffsetX || 0}%</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    step="5"
                    value={settings.imageOffsetX || 0}
                    onChange={(e) => handleChange('imageOffsetX', parseInt(e.target.value))}
                    className="w-full cursor-pointer accent-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label className="text-slate-300 text-sm">Position Y</Label>
                    <span className="text-slate-300 text-sm">{settings.imageOffsetY || 0}%</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    step="5"
                    value={settings.imageOffsetY || 0}
                    onChange={(e) => handleChange('imageOffsetY', parseInt(e.target.value))}
                    className="w-full cursor-pointer accent-blue-500"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </TabsContent>

      <TabsContent value="layout" className="space-y-6 mt-6">
        <div className="space-y-3">
          <Label htmlFor="textAlign" className="text-white font-semibold">Alignement du texte</Label>
          <Select value={settings.layout} onValueChange={(value) => handleChange('layout', value)}>
            <SelectTrigger id="textAlign" className="bg-slate-700 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="left" className="text-white">À gauche</SelectItem>
              <SelectItem value="center" className="text-white">Au centre</SelectItem>
              <SelectItem value="right" className="text-white">À droite</SelectItem>
              <SelectItem value="split" className="text-white">Divisé</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label htmlFor="accentColor" className="text-white font-semibold">Couleur d'accent</Label>
          <div className="flex flex-wrap gap-2">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => handleChange('accentColor', color)}
                className={`w-10 h-10 rounded-lg border-2 transition ${
                  settings.accentColor === color ? 'border-gray-800' : 'border-gray-200'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <input
              id="accentColor"
              type="color"
              value={settings.accentColor}
              onChange={(e) => handleChange('accentColor', e.target.value)}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <span className="text-sm text-slate-300">{settings.accentColor}</span>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg border border-slate-600">
          <Label htmlFor="showAccent" className="text-white font-semibold">Afficher les éléments décoratifs</Label>
          <Switch
            id="showAccent"
            checked={settings.showAccent}
            onCheckedChange={(checked: boolean) => handleChange('showAccent', checked)}
          />
        </div>
      </TabsContent>

      <TabsContent value="platform" className="space-y-6 mt-6">
        <div className="space-y-3">
          <Label htmlFor="platform" className="text-white font-semibold">Plateforme</Label>
          <Select value={settings.platform} onValueChange={(value) => handleChange('platform', value)}>
            <SelectTrigger id="platform" className="bg-slate-700 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="linkedin" className="text-white">LinkedIn (1584×396)</SelectItem>
              <SelectItem value="facebook" className="text-white">Facebook (820×312)</SelectItem>
              <SelectItem value="twitter" className="text-white">Twitter/X (1500×500)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="bg-slate-700 p-4 rounded-lg border border-slate-600">
          <p className="text-sm text-slate-300 mb-3 font-semibold">Dimensions de la bannière:</p>
          <div className="space-y-2 text-sm">
            <p className="text-slate-300">
              <span className="font-semibold">Largeur:</span>{' '}
              {settings.platform === 'linkedin'
                ? '1584 px'
                : settings.platform === 'facebook'
                  ? '820 px'
                  : '1500 px'}
            </p>
            <p className="text-slate-300">
              <span className="font-semibold">Hauteur:</span>{' '}
              {settings.platform === 'linkedin'
                ? '396 px'
                : settings.platform === 'facebook'
                  ? '312 px'
                  : '500 px'}
            </p>
            <p className="text-slate-300">
              <span className="font-semibold">Ratio:</span>{' '}
              {settings.platform === 'linkedin'
                ? '4:1'
                : settings.platform === 'facebook'
                  ? '2.63:1'
                  : '3:1'}
            </p>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
