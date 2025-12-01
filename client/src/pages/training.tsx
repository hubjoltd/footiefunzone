import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { 
  Dribbble, Target, Users, Shield, Heart, Lightbulb, ChevronRight, X
} from 'lucide-react';
import { trainingGuides } from '@/lib/data';
import type { TrainingGuide } from '@/lib/types';

const categories = [
  { id: 'all', label: 'All Skills', icon: Target },
  { id: 'dribbling', label: 'Dribbling', icon: Dribbble },
  { id: 'shooting', label: 'Shooting', icon: Target },
  { id: 'passing', label: 'Passing', icon: Users },
  { id: 'defending', label: 'Defending', icon: Shield },
  { id: 'fitness', label: 'Fitness', icon: Heart },
];

const difficultyColors = {
  beginner: 'bg-green-500/20 text-green-600 dark:text-green-400',
  intermediate: 'bg-amber-500/20 text-amber-600 dark:text-amber-400',
  advanced: 'bg-red-500/20 text-red-600 dark:text-red-400',
};

const categoryColors = {
  dribbling: 'from-emerald-500 to-green-600',
  shooting: 'from-amber-500 to-orange-600',
  passing: 'from-blue-500 to-indigo-600',
  defending: 'from-red-500 to-rose-600',
  fitness: 'from-purple-500 to-violet-600',
};

export default function TrainingPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGuide, setSelectedGuide] = useState<TrainingGuide | null>(null);

  const filteredGuides = trainingGuides.filter(
    g => activeCategory === 'all' || g.category === activeCategory
  );

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat?.icon || Target;
  };

  return (
    <div className="min-h-screen pb-24 pt-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-heading text-3xl font-bold mb-2" data-testid="text-training-title">
          Training Guides
        </h1>
        <p className="text-muted-foreground">
          Master your football skills with expert tips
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
              onClick={() => setActiveCategory(cat.id)}
              className="whitespace-nowrap gap-1.5"
              data-testid={`button-category-${cat.id}`}
            >
              <IconComponent className="w-4 h-4" />
              {cat.label}
            </Button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filteredGuides.map((guide, index) => {
          const IconComponent = getCategoryIcon(guide.category);
          
          return (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer"
                onClick={() => setSelectedGuide(guide)}
                data-testid={`guide-${guide.id}`}
              >
                <div className="flex items-center gap-4 p-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${categoryColors[guide.category]} flex items-center justify-center flex-shrink-0`}
                  >
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading font-semibold text-lg mb-1 truncate">
                      {guide.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Badge className={`${difficultyColors[guide.difficulty]} border-0 text-xs`}>
                        {guide.difficulty}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {guide.steps.length} steps
                      </span>
                    </div>
                  </div>
                  
                  <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end md:items-center justify-center"
            onClick={() => setSelectedGuide(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-card rounded-t-2xl md:rounded-xl w-full md:max-w-lg max-h-[85vh] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const IconComponent = getCategoryIcon(selectedGuide.category);
                
                return (
                  <>
                    <div
                      className={`bg-gradient-to-br ${categoryColors[selectedGuide.category]} p-6 relative`}
                    >
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/20"
                        onClick={() => setSelectedGuide(null)}
                        data-testid="button-close-guide"
                      >
                        <X className="w-5 h-5" />
                      </Button>
                      
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h2 className="font-heading text-2xl font-bold text-white mb-1">
                            {selectedGuide.title}
                          </h2>
                          <Badge className={`${difficultyColors[selectedGuide.difficulty]} border-0`}>
                            {selectedGuide.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6 overflow-y-auto max-h-[calc(85vh-150px)]">
                      <h3 className="font-heading font-semibold text-lg mb-4">
                        Steps to Master
                      </h3>
                      
                      <ol className="space-y-4 mb-6">
                        {selectedGuide.steps.map((step, index) => (
                          <li key={index} className="flex gap-3">
                            <span className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                              {index + 1}
                            </span>
                            <p className="text-foreground pt-0.5">{step}</p>
                          </li>
                        ))}
                      </ol>
                      
                      <Card className="p-4 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900">
                        <div className="flex gap-3">
                          <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-1">
                              Pro Tip
                            </h4>
                            <p className="text-amber-700 dark:text-amber-400 text-sm">
                              {selectedGuide.tip}
                            </p>
                          </div>
                        </div>
                      </Card>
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
