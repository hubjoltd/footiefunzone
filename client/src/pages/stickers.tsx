import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Star, Trophy, Shield, Target, Crown, Zap, Brain, Flag, 
  Flame, Sparkles, Award, Medal, Clock, Lock, Check, X
} from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { stickers } from '@/lib/data';
import type { Sticker } from '@/lib/types';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'players', label: 'Players' },
  { id: 'teams', label: 'Teams' },
  { id: 'trophies', label: 'Trophies' },
  { id: 'special', label: 'Special' },
];

const iconMap: Record<string, typeof Star> = {
  star: Star,
  trophy: Trophy,
  shield: Shield,
  target: Target,
  crown: Crown,
  zap: Zap,
  brain: Brain,
  flag: Flag,
  flame: Flame,
  sparkles: Sparkles,
  award: Award,
  medal: Medal,
  clock: Clock,
  hand: Shield,
  boot: Zap,
  hat: Crown,
  bicycle: Zap,
  undo: Zap,
};

const rarityColors = {
  common: 'from-slate-400 to-slate-500',
  rare: 'from-blue-400 to-blue-600',
  legendary: 'from-amber-400 to-orange-500',
};

const rarityBadgeColors = {
  common: 'bg-slate-500/20 text-slate-300',
  rare: 'bg-blue-500/20 text-blue-300',
  legendary: 'bg-amber-500/20 text-amber-300',
};

export default function StickersPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSticker, setSelectedSticker] = useState<Sticker | null>(null);
  const { isStickerUnlocked, progress } = useLocalStorage();

  const filteredStickers = stickers.filter(
    s => activeCategory === 'all' || s.category === activeCategory
  );

  const unlockedCount = stickers.filter(s => isStickerUnlocked(s.id)).length;
  const totalCount = stickers.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="min-h-screen pb-24 pt-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-heading text-3xl font-bold mb-2" data-testid="text-stickers-title">
          Sticker Book
        </h1>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-emerald-400"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            {unlockedCount}/{totalCount}
          </span>
        </div>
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

      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {filteredStickers.map((sticker, index) => {
          const isUnlocked = isStickerUnlocked(sticker.id);
          const IconComponent = iconMap[sticker.imageIcon] || Star;

          return (
            <motion.div
              key={sticker.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
            >
              <Card
                className={`aspect-square overflow-hidden cursor-pointer hover-elevate active-elevate-2 ${
                  !isUnlocked ? 'grayscale' : ''
                }`}
                onClick={() => setSelectedSticker(sticker)}
                data-testid={`sticker-${sticker.id}`}
              >
                <div
                  className={`w-full h-full bg-gradient-to-br ${rarityColors[sticker.rarity]} p-2 flex flex-col items-center justify-center relative`}
                >
                  {sticker.rarity === 'legendary' && isUnlocked && (
                    <div className="absolute inset-0 overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                      />
                    </div>
                  )}
                  
                  {!isUnlocked && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                      <Lock className="w-8 h-8 text-white/60" />
                    </div>
                  )}
                  
                  <IconComponent
                    className={`w-10 h-10 md:w-12 md:h-12 ${isUnlocked ? 'text-white' : 'text-white/40'}`}
                    strokeWidth={1.5}
                  />
                  
                  <Badge
                    className={`absolute top-1 right-1 text-[10px] px-1.5 py-0.5 ${
                      rarityBadgeColors[sticker.rarity]
                    } border-0`}
                  >
                    {sticker.rarity.charAt(0).toUpperCase()}
                  </Badge>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedSticker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedSticker(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="bg-card rounded-xl overflow-hidden max-w-sm w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const isUnlocked = isStickerUnlocked(selectedSticker.id);
                const IconComponent = iconMap[selectedSticker.imageIcon] || Star;
                
                return (
                  <>
                    <div
                      className={`aspect-square bg-gradient-to-br ${rarityColors[selectedSticker.rarity]} p-8 flex items-center justify-center relative`}
                    >
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 text-white/80 hover:text-white hover:bg-white/20"
                        onClick={() => setSelectedSticker(null)}
                        data-testid="button-close-sticker"
                      >
                        <X className="w-5 h-5" />
                      </Button>
                      
                      {!isUnlocked && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Lock className="w-16 h-16 text-white/60" />
                        </div>
                      )}
                      
                      {isUnlocked && selectedSticker.rarity === 'legendary' && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                        />
                      )}
                      
                      <motion.div
                        animate={isUnlocked ? { rotate: [0, 5, -5, 0] } : {}}
                        transition={{ repeat: Infinity, duration: 3 }}
                      >
                        <IconComponent
                          className={`w-32 h-32 ${isUnlocked ? 'text-white' : 'text-white/40'}`}
                          strokeWidth={1}
                        />
                      </motion.div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h2 className="font-heading text-xl font-bold">
                          {selectedSticker.name}
                        </h2>
                        <Badge className={`${rarityBadgeColors[selectedSticker.rarity]} border-0`}>
                          {selectedSticker.rarity}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-4">
                        Category: {selectedSticker.category.charAt(0).toUpperCase() + selectedSticker.category.slice(1)}
                      </p>
                      
                      <div className="flex items-center gap-2">
                        {isUnlocked ? (
                          <Badge variant="outline" className="gap-1">
                            <Check className="w-3 h-3" />
                            Collected
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1">
                            <Lock className="w-3 h-3" />
                            Locked - Play games to unlock!
                          </Badge>
                        )}
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
