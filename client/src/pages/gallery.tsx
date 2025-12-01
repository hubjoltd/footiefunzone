import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Image, Heart, Download, X, Trophy, CircleDot, Building2, Goal, Users
} from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { wallpapers } from '@/lib/data';
import type { Wallpaper } from '@/lib/types';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'stadiums', label: 'Stadiums' },
  { id: 'action', label: 'Action' },
  { id: 'moments', label: 'Moments' },
  { id: 'abstract', label: 'Abstract' },
];

const iconMap: Record<string, typeof Trophy> = {
  trophy: Trophy,
  ball: CircleDot,
  stadium: Building2,
  goal: Goal,
  player: Users,
};

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const { isWallpaperFavorite, toggleFavoriteWallpaper } = useLocalStorage();

  const filteredWallpapers = wallpapers.filter(
    w => activeCategory === 'all' || w.category === activeCategory
  );

  const handleDownload = (wallpaper: Wallpaper) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#059669');
      gradient.addColorStop(0.5, '#10b981');
      gradient.addColorStop(1, '#34d399');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.font = 'bold 200px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(wallpaper.title, canvas.width / 2, canvas.height / 2);
      
      const link = document.createElement('a');
      link.download = `${wallpaper.title.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="min-h-screen pb-24 pt-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-heading text-3xl font-bold mb-2" data-testid="text-gallery-title">
          Wallpapers
        </h1>
        <p className="text-muted-foreground">
          Football-themed backgrounds for your device
        </p>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide mb-6">
        {categories.map(cat => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveCategory(cat.id)}
            className="whitespace-nowrap"
            data-testid={`button-category-${cat.id}`}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredWallpapers.map((wallpaper, index) => {
          const isFavorite = isWallpaperFavorite(wallpaper.id);
          const IconComponent = iconMap[wallpaper.iconType] || Trophy;

          return (
            <motion.div
              key={wallpaper.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer group"
                onClick={() => setSelectedWallpaper(wallpaper)}
                data-testid={`wallpaper-${wallpaper.id}`}
              >
                <div
                  className={`aspect-video bg-gradient-to-br ${wallpaper.gradient} relative flex items-center justify-center`}
                >
                  <IconComponent className="w-12 h-12 text-white/40" strokeWidth={1.5} />
                  
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Image className="w-8 h-8 text-white" />
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`absolute top-2 right-2 w-8 h-8 rounded-full ${
                      isFavorite 
                        ? 'bg-red-500 text-white hover:bg-red-600' 
                        : 'bg-white/20 text-white hover:bg-white/40'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavoriteWallpaper(wallpaper.id);
                    }}
                    data-testid={`button-favorite-${wallpaper.id}`}
                  >
                    <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                  </Button>
                </div>
                
                <div className="p-3">
                  <h3 className="font-medium text-sm truncate">{wallpaper.title}</h3>
                  <p className="text-xs text-muted-foreground capitalize">
                    {wallpaper.category}
                  </p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedWallpaper && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex flex-col"
            onClick={() => setSelectedWallpaper(null)}
          >
            <div className="flex items-center justify-between p-4">
              <h2 className="font-heading font-semibold text-white text-lg">
                {selectedWallpaper.title}
              </h2>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => setSelectedWallpaper(null)}
                data-testid="button-close-wallpaper"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
            
            <div 
              className="flex-1 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const IconComponent = iconMap[selectedWallpaper.iconType] || Trophy;
                const isFavorite = isWallpaperFavorite(selectedWallpaper.id);
                
                return (
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className={`w-full max-w-3xl aspect-video bg-gradient-to-br ${selectedWallpaper.gradient} rounded-xl flex items-center justify-center relative overflow-hidden`}
                  >
                    <IconComponent className="w-32 h-32 text-white/30" strokeWidth={1} />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <Badge variant="secondary" className="bg-white/20 text-white border-0">
                        1920 x 1080
                      </Badge>
                      
                      <div className="flex gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          className={`gap-1.5 ${
                            isFavorite 
                              ? 'bg-red-500 hover:bg-red-600 text-white' 
                              : 'bg-white/20 hover:bg-white/30 text-white'
                          }`}
                          onClick={() => toggleFavoriteWallpaper(selectedWallpaper.id)}
                          data-testid="button-favorite-preview"
                        >
                          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                          {isFavorite ? 'Saved' : 'Save'}
                        </Button>
                        
                        <Button
                          size="sm"
                          className="gap-1.5"
                          onClick={() => handleDownload(selectedWallpaper)}
                          data-testid="button-download-wallpaper"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
