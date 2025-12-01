import { useState, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  History, Trophy, Users, Scale, Building2, ChevronLeft, ChevronRight, Shuffle
} from 'lucide-react';
import { funFacts } from '@/lib/data';
import type { FunFact } from '@/lib/types';

const categories = [
  { id: 'all', label: 'All Facts', icon: Shuffle },
  { id: 'history', label: 'History', icon: History },
  { id: 'records', label: 'Records', icon: Trophy },
  { id: 'legends', label: 'Legends', icon: Users },
  { id: 'rules', label: 'Rules', icon: Scale },
  { id: 'stadiums', label: 'Stadiums', icon: Building2 },
];

const categoryColors = {
  history: 'from-amber-500 to-orange-600',
  records: 'from-emerald-500 to-green-600',
  legends: 'from-purple-500 to-violet-600',
  rules: 'from-blue-500 to-indigo-600',
  stadiums: 'from-rose-500 to-red-600',
};

const categoryIcons: Record<string, typeof History> = {
  history: History,
  records: Trophy,
  legends: Users,
  rules: Scale,
  stadiums: Building2,
};

export default function FactsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const constraintsRef = useRef(null);

  const filteredFacts = funFacts.filter(
    f => activeCategory === 'all' || f.category === activeCategory
  );

  const currentFact = filteredFacts[currentIndex];

  const nextCard = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredFacts.length);
  };

  const prevCard = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredFacts.length) % filteredFacts.length);
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x > threshold) {
      prevCard();
    } else if (info.offset.x < -threshold) {
      nextCard();
    }
  };

  const shuffleFacts = () => {
    const randomIndex = Math.floor(Math.random() * filteredFacts.length);
    setDirection(1);
    setCurrentIndex(randomIndex);
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setCurrentIndex(0);
    setDirection(0);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
  };

  return (
    <div className="min-h-screen pb-24 pt-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-heading text-3xl font-bold mb-2" data-testid="text-facts-title">
          Fun Facts
        </h1>
        <p className="text-muted-foreground">
          Discover amazing football trivia
        </p>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide mb-6">
        {categories.map(cat => {
          const IconComponent = cat.icon;
          return (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleCategoryChange(cat.id)}
              className="whitespace-nowrap gap-1.5"
              data-testid={`button-category-${cat.id}`}
            >
              <IconComponent className="w-4 h-4" />
              {cat.label}
            </Button>
          );
        })}
      </div>

      <div 
        ref={constraintsRef}
        className="relative h-[400px] md:h-[450px] flex items-center justify-center"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[...Array(Math.min(3, filteredFacts.length))].map((_, i) => (
            <div
              key={i}
              className="absolute w-[90%] max-w-md aspect-[3/4] bg-card rounded-2xl shadow-lg"
              style={{
                transform: `scale(${1 - (i + 1) * 0.05}) translateY(${(i + 1) * 8}px)`,
                opacity: 0.5 - i * 0.15,
                zIndex: -i - 1,
              }}
            />
          ))}
        </div>

        <AnimatePresence initial={false} custom={direction} mode="wait">
          {currentFact && (
            <motion.div
              key={currentFact.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="w-[90%] max-w-md cursor-grab active:cursor-grabbing"
              data-testid={`fact-card-${currentFact.id}`}
            >
              {(() => {
                const IconComponent = categoryIcons[currentFact.category] || History;
                
                return (
                  <Card className="overflow-hidden shadow-xl">
                    <div
                      className={`bg-gradient-to-br ${categoryColors[currentFact.category]} p-6 relative`}
                    >
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-white/20" />
                        <div className="absolute bottom-4 left-4 w-20 h-20 rounded-full bg-white/10" />
                      </div>
                      
                      <div className="relative z-10 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <Badge className="bg-white/20 text-white border-0 text-xs mb-1">
                            {currentFact.category.charAt(0).toUpperCase() + currentFact.category.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6 min-h-[200px] flex flex-col">
                      <h2 className="font-heading text-xl font-bold mb-4">
                        {currentFact.title}
                      </h2>
                      <p className="text-foreground leading-relaxed flex-1">
                        {currentFact.fact}
                      </p>
                      
                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                        <span className="text-sm text-muted-foreground">
                          {currentIndex + 1} of {filteredFacts.length}
                        </span>
                        <div className="flex gap-1">
                          {filteredFacts.slice(0, Math.min(5, filteredFacts.length)).map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                i === currentIndex % Math.min(5, filteredFacts.length)
                                  ? 'bg-primary'
                                  : 'bg-muted'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-4 mt-6">
        <Button
          variant="outline"
          size="icon"
          onClick={prevCard}
          disabled={filteredFacts.length <= 1}
          className="h-12 w-12 rounded-full"
          data-testid="button-prev-fact"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        
        <Button
          variant="secondary"
          onClick={shuffleFacts}
          className="gap-2"
          data-testid="button-shuffle-facts"
        >
          <Shuffle className="w-4 h-4" />
          Shuffle
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          onClick={nextCard}
          disabled={filteredFacts.length <= 1}
          className="h-12 w-12 rounded-full"
          data-testid="button-next-fact"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>
      
      <p className="text-center text-muted-foreground text-sm mt-4">
        Swipe or use arrows to browse facts
      </p>
    </div>
  );
}
