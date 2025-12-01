import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, RotateCcw } from 'lucide-react';

interface FreeKickGameProps {
  onEnd: (score: number) => void;
}

type AimZone = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

const TOTAL_KICKS = 5;

export function FreeKickGame({ onEnd }: FreeKickGameProps) {
  const [gameState, setGameState] = useState<'ready' | 'aiming' | 'shooting' | 'result' | 'ended'>('ready');
  const [score, setScore] = useState(0);
  const [kicks, setKicks] = useState(0);
  const [power, setPower] = useState(0);
  const [isPowerCharging, setIsPowerCharging] = useState(false);
  const [selectedZone, setSelectedZone] = useState<AimZone | null>(null);
  const [keeperZone, setKeeperZone] = useState<AimZone | null>(null);
  const [lastResult, setLastResult] = useState<'goal' | 'saved' | 'missed' | null>(null);
  const [ballAnimation, setBallAnimation] = useState<{ x: number; y: number } | null>(null);

  const zones: AimZone[] = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'];

  const getZonePosition = (zone: AimZone): { x: number; y: number } => {
    const positions: Record<AimZone, { x: number; y: number }> = {
      'top-left': { x: 15, y: 25 },
      'top-center': { x: 50, y: 20 },
      'top-right': { x: 85, y: 25 },
      'bottom-left': { x: 20, y: 60 },
      'bottom-center': { x: 50, y: 65 },
      'bottom-right': { x: 80, y: 60 },
    };
    return positions[zone];
  };

  const startGame = () => {
    setScore(0);
    setKicks(0);
    setSelectedZone(null);
    setKeeperZone(null);
    setLastResult(null);
    setBallAnimation(null);
    setPower(0);
    setGameState('aiming');
  };

  const selectZone = (zone: AimZone) => {
    if (gameState !== 'aiming') return;
    setSelectedZone(zone);
    setPower(0);
    setIsPowerCharging(true);
    setGameState('shooting');
  };

  const shoot = useCallback(() => {
    if (gameState !== 'shooting' || !selectedZone) return;
    
    setIsPowerCharging(false);
    const finalPower = power;
    
    const keeperPosition = zones[Math.floor(Math.random() * zones.length)];
    setKeeperZone(keeperPosition);

    const targetPos = getZonePosition(selectedZone);
    setBallAnimation(targetPos);

    setTimeout(() => {
      let result: 'goal' | 'saved' | 'missed';
      
      if (finalPower < 30 || finalPower > 95) {
        result = 'missed';
      } else if (keeperPosition === selectedZone) {
        result = Math.random() > 0.3 ? 'saved' : 'goal';
      } else {
        result = 'goal';
      }

      if (result === 'goal') {
        const powerBonus = finalPower >= 70 && finalPower <= 85 ? 10 : 0;
        setScore(s => s + 20 + powerBonus);
      }

      setLastResult(result);
      setGameState('result');
    }, 800);
  }, [gameState, selectedZone, power, zones]);

  const nextKick = () => {
    const newKicks = kicks + 1;
    setKicks(newKicks);
    
    if (newKicks >= TOTAL_KICKS) {
      setGameState('ended');
    } else {
      setSelectedZone(null);
      setKeeperZone(null);
      setLastResult(null);
      setBallAnimation(null);
      setPower(0);
      setGameState('aiming');
    }
  };

  useEffect(() => {
    if (!isPowerCharging) return;
    
    let increasing = true;
    const interval = setInterval(() => {
      setPower(prev => {
        if (prev >= 100) increasing = false;
        if (prev <= 0) increasing = true;
        return increasing ? prev + 3 : prev - 3;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isPowerCharging]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 bg-gradient-to-b from-blue-900 to-indigo-950">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between mb-4">
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-white/20 text-white border-0" data-testid="badge-score">
            Score: {score}
          </Badge>
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-white/20 text-white border-0" data-testid="badge-kicks">
            Kick {Math.min(kicks + 1, TOTAL_KICKS)}/{TOTAL_KICKS}
          </Badge>
        </div>

        <div className="relative aspect-[4/3] bg-gradient-to-b from-green-600 to-green-700 rounded-lg overflow-hidden border-4 border-white/30">
          <div className="absolute inset-x-0 top-0 h-2/3 flex items-start justify-center pt-4">
            <div className="relative w-[70%] h-[60%]">
              <div className="absolute inset-0 border-4 border-white rounded-t-lg bg-black/30">
                <div className="absolute inset-1 grid grid-cols-3 grid-rows-2">
                  {zones.map(zone => {
                    const isSelected = selectedZone === zone;
                    const isKeeperHere = keeperZone === zone;
                    
                    return (
                      <button
                        key={zone}
                        className={`border border-white/20 transition-all ${
                          gameState === 'aiming' ? 'hover:bg-white/30 cursor-pointer active:bg-white/40' : ''
                        } ${isSelected ? 'bg-amber-500/40' : ''}`}
                        onClick={() => selectZone(zone)}
                        disabled={gameState !== 'aiming'}
                        data-testid={`button-zone-${zone}`}
                      >
                        {isKeeperHere && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-full h-full flex items-center justify-center"
                          >
                            <div className="w-8 h-12 bg-yellow-400 rounded-full relative">
                              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-yellow-300 rounded-full" />
                            </div>
                          </motion.div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="absolute inset-x-0 -bottom-4 flex justify-center gap-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-6 h-10 bg-blue-900/80 rounded-t" />
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <AnimatePresence>
              {!ballAnimation && gameState !== 'ended' && (
                <motion.div
                  className="w-8 h-8 bg-white rounded-full shadow-lg relative"
                  initial={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-100 to-gray-200 rounded-full" />
                  <div className="absolute inset-1 border border-gray-900/10 rounded-full" />
                </motion.div>
              )}
            </AnimatePresence>
            
            {ballAnimation && (
              <motion.div
                className="absolute w-8 h-8 bg-white rounded-full shadow-lg"
                initial={{ x: 0, y: 0, scale: 1 }}
                animate={{
                  x: (ballAnimation.x - 50) * 3,
                  y: -200 + (ballAnimation.y * 1.5),
                  scale: 0.4,
                }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-100 to-gray-200 rounded-full" />
              </motion.div>
            )}
          </div>

          {gameState === 'ready' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-bold text-white mb-4" data-testid="text-game-title">
                  Free Kick Challenge
                </h2>
                <p className="text-white/80 mb-6 px-4" data-testid="text-game-instructions">
                  Aim for a zone, then time your power!
                  <br />
                  Beat the keeper to score!
                </p>
                <Button onClick={startGame} size="lg" className="gap-2" data-testid="button-start-game">
                  <Play className="w-5 h-5" />
                  Start Game
                </Button>
              </div>
            </div>
          )}

          {gameState === 'result' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 z-20"
            >
              <div className="text-center">
                <h2 className={`font-heading text-4xl font-bold mb-4 ${
                  lastResult === 'goal' ? 'text-green-400' : 
                  lastResult === 'saved' ? 'text-amber-400' : 'text-red-400'
                }`} data-testid="text-result">
                  {lastResult === 'goal' ? 'GOAL!' : lastResult === 'saved' ? 'SAVED!' : 'MISSED!'}
                </h2>
                <Button onClick={nextKick} data-testid="button-next-kick">
                  {kicks + 1 >= TOTAL_KICKS ? 'See Results' : 'Next Kick'}
                </Button>
              </div>
            </motion.div>
          )}

          {gameState === 'ended' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-bold text-white mb-2" data-testid="text-final-score-label">
                  Final Score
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
        </div>

        {gameState === 'shooting' && (
          <div className="mt-6 space-y-4">
            <div className="h-8 bg-gray-800 rounded-full overflow-hidden relative" data-testid="power-bar">
              <motion.div
                className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-green-500"
                animate={{ width: `${power}%` }}
              />
              <div className="absolute inset-y-0 left-[65%] w-[20%] border-x-2 border-white/50" />
              <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                Power: {power}%
              </span>
            </div>
            <Button
              onClick={shoot}
              size="lg"
              className="w-full text-lg font-heading"
              data-testid="button-shoot"
            >
              SHOOT!
            </Button>
            <p className="text-center text-white/60 text-sm">
              Aim for 70-85% power for bonus points!
            </p>
          </div>
        )}

        {gameState === 'aiming' && (
          <p className="text-center text-white/80 mt-6" data-testid="text-aim-instruction">
            Tap a zone in the goal to aim your shot!
          </p>
        )}
      </div>
    </div>
  );
}
