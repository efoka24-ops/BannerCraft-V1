import { forwardRef } from 'react';

const PLATFORM_SIZES = {
  linkedin: { width: 1584, height: 396, label: 'LinkedIn', ratio: '4:1' },
  facebook: { width: 820, height: 312, label: 'Facebook', ratio: '2.63:1' },
  twitter: { width: 1500, height: 500, label: 'Twitter/X', ratio: '3:1' }
};

interface BannerCanvasProps {
  platform?: 'linkedin' | 'facebook' | 'twitter';
  backgroundColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  backgroundType?: 'gradient' | 'solid' | 'image';
  backgroundImage?: string;
  imageScale?: number;
  imageOffsetX?: number;
  imageOffsetY?: number;
  headline?: string;
  tagline?: string;
  textColor?: string;
  accentColor?: string;
  layout?: 'left' | 'center' | 'right' | 'split';
  showAccent?: boolean;
  fontSize?: 'small' | 'medium' | 'large';
  taglineSize?: number;
}

const BannerCanvas = forwardRef<HTMLDivElement, BannerCanvasProps>(({ 
  platform = 'linkedin',
  backgroundColor = '#1a1a2e',
  gradientFrom = '#667eea',
  gradientTo = '#764ba2',
  backgroundType = 'gradient',
  backgroundImage = '',
  imageScale = 100,
  imageOffsetX = 0,
  imageOffsetY = 0,
  headline = 'Votre Titre Ici',
  tagline = 'Votre sous-titre professionnel',
  textColor = '#ffffff',
  accentColor = '#8b5cf6',
  layout = 'left',
  showAccent = true,
  fontSize = 'medium',
  taglineSize = 1
}, ref) => {
  const size = PLATFORM_SIZES[platform as keyof typeof PLATFORM_SIZES];
  const scale = 600 / size.width;

  const getBackground = () => {
    switch (backgroundType) {
      case 'gradient':
        return `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`;
      case 'image':
        return backgroundImage ? `url(${backgroundImage})` : backgroundColor;
      default:
        return backgroundColor;
    }
  };

  const fontSizes = {
    small: { headline: 2.5, tagline: 1.2 },
    medium: { headline: 3.5, tagline: 1.5 },
    large: { headline: 4.5, tagline: 1.8 }
  };

  const layoutStyles: Record<string, string> = {
    left: 'items-start text-left pl-16',
    center: 'items-center text-center',
    right: 'items-end text-right pr-16',
    split: 'items-start text-left pl-16'
  };

  return (
    <div className="relative overflow-hidden rounded-xl shadow-2xl">
      <div
        ref={ref}
        className="relative flex flex-col justify-center overflow-hidden"
        style={{
          width: size.width * scale,
          height: size.height * scale,
          background: getBackground(),
          backgroundSize: backgroundType === 'image' ? `${imageScale}%` : 'cover',
          backgroundPosition: backgroundType === 'image' ? `calc(50% + ${imageOffsetX}%) calc(50% + ${imageOffsetY}%)` : 'center'
        }}
      >
        {/* Overlay for images */}
        {backgroundType === 'image' && backgroundImage && (
          <div 
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          />
        )}

        {/* Decorative elements */}
        {showAccent && (
          <>
            <div 
              className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30"
              style={{ backgroundColor: accentColor, transform: 'translate(30%, -30%)' }}
            />
            <div 
              className="absolute bottom-0 left-0 w-24 h-24 rounded-full blur-2xl opacity-20"
              style={{ backgroundColor: accentColor, transform: 'translate(-30%, 30%)' }}
            />
          </>
        )}

        {/* Content */}
        <div className={`relative z-10 flex flex-col ${layoutStyles[layout]} w-full h-full justify-center`}>
          {showAccent && (
            <div 
              className="w-12 h-1 mb-4 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
          )}
          <h1 
            className="font-bold leading-tight tracking-tight"
            style={{ 
              color: textColor,
              fontSize: `${fontSizes[fontSize as keyof typeof fontSizes].headline}rem`,
              textShadow: backgroundType === 'image' ? '0 2px 10px rgba(0,0,0,0.3)' : 'none'
            }}
          >
            {headline}
          </h1>
          <p 
            className="mt-2 font-light opacity-90"
            style={{ 
              color: textColor,
              fontSize: `${fontSizes[fontSize as keyof typeof fontSizes].tagline * (taglineSize || 1)}rem`
            }}
          >
            {tagline}
          </p>
        </div>
      </div>

      {/* Platform badge */}
      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
        <span className="text-white text-xs font-medium">{size.label} • {size.width}×{size.height}</span>
      </div>
    </div>
  );
});

BannerCanvas.displayName = 'BannerCanvas';

export default BannerCanvas;
