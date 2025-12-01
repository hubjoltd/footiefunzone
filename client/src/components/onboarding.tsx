import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Dribbble, BookOpen, Target, Image, Lightbulb, ChevronRight, ChevronLeft } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: Dribbble,
    title: 'Play Offline Games',
    description: 'Challenge yourself with fun football mini-games. Master dribbling, shooting, and free kicks - all without internet!',
    color: 'from-emerald-500 to-green-600',
    bgPattern: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%)',
  },
  {
    icon: BookOpen,
    title: 'Collect Stickers',
    description: 'Build your digital sticker collection! Unlock rare players, legendary teams, and special moments as you play.',
    color: 'from-amber-500 to-orange-600',
    bgPattern: 'radial-gradient(circle at 70% 40%, rgba(255,255,255,0.1) 0%, transparent 50%)',
  },
  {
    icon: Target,
    title: 'Learn & Train',
    description: 'Access expert training guides and skill tips. From basic ball control to advanced techniques - become a better player!',
    color: 'from-blue-500 to-indigo-600',
    bgPattern: 'radial-gradient(circle at 50% 60%, rgba(255,255,255,0.1) 0%, transparent 50%)',
  },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      <div className="absolute top-4 right-4 z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={onComplete}
          className="text-muted-foreground hover:text-foreground"
          data-testid="button-skip-onboarding"
        >
          Skip
        </Button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col items-center justify-center px-6"
        >
          <div
            className={`w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br ${slides[currentSlide].color} flex items-center justify-center mb-8 shadow-lg relative overflow-hidden`}
            style={{ background: slides[currentSlide].bgPattern }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].color} opacity-90`} />
            <motion.div
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="relative z-10"
            >
              {(() => {
                const IconComponent = slides[currentSlide].icon;
                return <IconComponent className="w-20 h-20 md:w-28 md:h-28 text-white" strokeWidth={1.5} />;
              })()}
            </motion.div>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" style={{ background: slides[currentSlide].bgPattern }} />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl md:text-4xl font-bold text-center mb-4"
            data-testid={`text-onboarding-title-${currentSlide}`}
          >
            {slides[currentSlide].title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-center text-lg md:text-xl max-w-md leading-relaxed"
            data-testid={`text-onboarding-description-${currentSlide}`}
          >
            {slides[currentSlide].description}
          </motion.p>
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-col items-center gap-6 pb-12 px-6">
        <div className="flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-primary w-8'
                  : 'bg-muted hover:bg-muted-foreground/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
              data-testid={`button-slide-indicator-${index}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-4 w-full max-w-sm">
          {currentSlide > 0 && (
            <Button
              variant="outline"
              size="lg"
              onClick={prevSlide}
              className="flex-1"
              data-testid="button-prev-slide"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </Button>
          )}
          <Button
            size="lg"
            onClick={nextSlide}
            className={`flex-1 font-heading font-semibold ${currentSlide === 0 ? 'w-full' : ''}`}
            data-testid="button-next-slide"
          >
            {currentSlide === slides.length - 1 ? (
              <>Get Started</>
            ) : (
              <>
                Next
                <ChevronRight className="w-5 h-5 ml-1" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
