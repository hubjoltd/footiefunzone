import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, RotateCcw } from 'lucide-react';

interface TargetShootingGameProps {
  onEnd: (score: number) => void;
}

interface TargetData {
  id: number;
  x: number;
  y: number;
  size: number;
  points: number;
  duration: number;
}

const GAME_TIME = 30;

export function TargetShootingGame({ onEnd }: TargetShootingGameProps) {
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'ended'>('ready');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [targets, setTargets] = useState<TargetData[]>([]);
  const [combo, setCombo] = useState(0);
  const [lastHit, setLastHit] = useState<{ x: number; y: number; points: number } | null>(null);
  const targetsRef = useRef<TargetData[]>([]);

  useEffect(() => {
    targetsRef.current = targets;
  }, [targets]);

  const spawnTarget = useCallback(() => {
    const size = Math.random() > 0.7 ? 40 : Math.random() > 0.4 ? 60 : 80;
    const points = size === 40 ? 30 : size === 60 ? 20 : 10;
    const duration = size === 40 ? 1500 : size === 60 ? 2000 : 2500;

    const newTarget: TargetData = {
      id: Date.now() + Math.random(),
      x: Math.random() * 70 + 15,
      y: Math.random() * 60 + 20,
      size,
      points,
      duration,
    };

    setTargets(prev => [...prev, newTarget]);

    setTimeout(() => {
      setTargets(prev => prev.filter(t => t.id !== newTarget.id));
    }, duration);
  }, []);

  const startGame = () => {
    setScore(0);
    setTimeLeft(GAME_TIME);
    setTargets([]);
    setCombo(0);
    setLastHit(null);
    setGameState('playing');
  };

  const hitTarget = (target: TargetData) => {
    const comboMultiplier = Math.min(1 + combo * 0.1, 2);
    const earnedPoints = Math.round(target.points * comboMultiplier);
    
    setScore(s => s + earnedPoints);
    setCombo(c => c + 1);
    setLastHit({ x: target.x, y: target.y, points: earnedPoints });
    setTargets(prev => prev.filter(t => t.id !== target.id));

    setTimeout(() => setLastHit(null), 500);
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawnInterval = setInterval(() => {
      if (targetsRef.current.length < 5) {
        spawnTarget();
      }
    }, 500);

    spawnTarget();

    return () => clearInterval(spawnInterval);
  }, [gameState, spawnTarget]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('ended');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'playing' || combo === 0) return;
    
    const comboTimer = setTimeout(() => {
      setCombo(0);
    }, 2000);

    return () => clearTimeout(comboTimer);
  }, [combo, gameState]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 bg-gradient-to-b from-amber-900 to-orange-950">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between mb-4 gap-2">
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-white/20 text-white border-0" data-testid="badge-score">
            Score: {score}
          </Badge>
          {combo > 1 && (
            <Badge variant="secondary" className="text-lg px-4 py-2 bg-amber-500/40 text-white border-0 animate-pulse" data-testid="badge-combo">
              {combo}x Combo!
            </Badge>
          )}
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-white/20 text-white border-0" data-testid="badge-time">
            Time: {timeLeft}s
          </Badge>
        </div>

        <div
          className="relative aspect-[4/3] bg-gradient-to-b from-green-600 to-green-800 rounded-lg overflow-hidden border-4 border-white/30"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
          data-testid="game-area"
        >
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-green-900/50 to-transparent" />
          
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-24 border-4 border-white/40 rounded-t-lg">
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-0.5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="border border-white/20" />
              ))}
            </div>
          </div>

          {gameState === 'ready' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-bold text-white mb-4" data-testid="text-game-title">
                  Target Practice
                </h2>
                <p className="text-white/80 mb-6 px-4" data-testid="text-game-instructions">
                  Tap on targets to score points!
                  <br />
                  Smaller targets = more points.
                  <br />
                  Build combos for multipliers!
                </p>
                <Button onClick={startGame} size="lg" className="gap-2" data-testid="button-start-game">
                  <Play className="w-5 h-5" />
                  Start Game
                </Button>
              </div>
            </div>
          )}

          {gameState === 'ended' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-bold text-white mb-2" data-testid="text-times-up">
                  Time's Up!
                </h2>
                <p className="text-4xl font-bold text-amber-400 mb-6" data-testid="text-final-score">
                  {score} points
                </p>
                <div className="flex gap-3 justify-center">
                  <Button onClick={startGame} variant="secondary" className="gap-2" data-testid="button-play-again">
                    <RotateCcw className="w-4 h-4" />
                    Play Again
                  </Button>
                  <Button onClick={() => onEnd(score)} data-testid="button-finish-game">
                    Finish
                  </Button>
                </div>
              </div>
            </div>
          )}

          <AnimatePresence>
            {targets.map(target => (
              <motion.button
                key={target.id}
                className="absolute cursor-pointer touch-manipulation"
                style={{
                  left: `${target.x}%`,
                  top: `${target.y}%`,
                  width: target.size,
                  height: target.size,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => hitTarget(target)}
                data-testid="button-target"
              >
                <div className="w-full h-full relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-lg" />
                  <div className="absolute inset-[15%] rounded-full bg-white" />
                  <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-red-500 to-red-700" />
                  <div className="absolute inset-[45%] rounded-full bg-white" />
                  <div className="absolute inset-[60%] rounded-full bg-gradient-to-br from-red-600 to-red-800" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>

          <AnimatePresence>
            {lastHit && (
              <motion.div
                className="absolute z-30 pointer-events-none"
                style={{
                  left: `${lastHit.x}%`,
                  top: `${lastHit.y}%`,
                }}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 0, y: -30 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-2xl font-bold text-amber-400 drop-shadow-lg" data-testid="text-points-earned">
                  +{lastHit.points}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {gameState === 'playing' && (
          <p className="text-center text-white/60 mt-4 text-sm" data-testid="text-tap-instruction">
            Tap the targets as fast as you can!
          </p>
        )}
      </div>
    </div>
  );
}
