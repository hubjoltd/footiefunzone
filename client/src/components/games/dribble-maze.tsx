import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Play, RotateCcw } from 'lucide-react';

interface DribbleMazeGameProps {
  onEnd: (score: number) => void;
}

interface Position {
  x: number;
  y: number;
}

interface Cone {
  x: number;
  y: number;
  id: number;
}

const GRID_SIZE = 10;
const GAME_TIME = 30;

export function DribbleMazeGame({ onEnd }: DribbleMazeGameProps) {
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'ended'>('ready');
  const [ballPos, setBallPos] = useState<Position>({ x: 0, y: GRID_SIZE - 1 });
  const [cones, setCones] = useState<Cone[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [collectedGoals, setCollectedGoals] = useState<number[]>([]);
  const [goals, setGoals] = useState<Position[]>([]);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const generateLevel = useCallback(() => {
    const newCones: Cone[] = [];
    for (let i = 0; i < 15; i++) {
      let x, y;
      do {
        x = Math.floor(Math.random() * GRID_SIZE);
        y = Math.floor(Math.random() * GRID_SIZE);
      } while (
        (x === 0 && y === GRID_SIZE - 1) ||
        (x === GRID_SIZE - 1 && y === 0) ||
        newCones.some(c => c.x === x && c.y === y)
      );
      newCones.push({ x, y, id: i });
    }
    setCones(newCones);

    const newGoals: Position[] = [];
    for (let i = 0; i < 5; i++) {
      let x, y;
      do {
        x = Math.floor(Math.random() * GRID_SIZE);
        y = Math.floor(Math.random() * GRID_SIZE);
      } while (
        (x === 0 && y === GRID_SIZE - 1) ||
        newCones.some(c => c.x === x && c.y === y) ||
        newGoals.some(g => g.x === x && g.y === y)
      );
      newGoals.push({ x, y });
    }
    setGoals(newGoals);
  }, []);

  const startGame = () => {
    setBallPos({ x: 0, y: GRID_SIZE - 1 });
    setScore(0);
    setTimeLeft(GAME_TIME);
    setCollectedGoals([]);
    generateLevel();
    setGameState('playing');
  };

  const moveBall = useCallback((dx: number, dy: number) => {
    if (gameState !== 'playing') return;

    setBallPos(prev => {
      const newX = Math.max(0, Math.min(GRID_SIZE - 1, prev.x + dx));
      const newY = Math.max(0, Math.min(GRID_SIZE - 1, prev.y + dy));

      const hitCone = cones.some(c => c.x === newX && c.y === newY);
      if (hitCone) {
        setScore(s => Math.max(0, s - 5));
        return prev;
      }

      const goalIndex = goals.findIndex(g => g.x === newX && g.y === newY);
      if (goalIndex !== -1 && !collectedGoals.includes(goalIndex)) {
        setCollectedGoals(prev => [...prev, goalIndex]);
        setScore(s => s + 20);
      }

      return { x: newX, y: newY };
    });
  }, [gameState, cones, goals, collectedGoals]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          moveBall(0, -1);
          break;
        case 'ArrowDown':
        case 's':
          moveBall(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
          moveBall(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
          moveBall(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveBall]);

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
    if (collectedGoals.length === goals.length && goals.length > 0) {
      setScore(s => s + 50);
      generateLevel();
      setCollectedGoals([]);
    }
  }, [collectedGoals, goals, generateLevel]);

  const cellSize = 100 / GRID_SIZE;

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 bg-gradient-to-b from-emerald-900 to-green-950">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-white/20 text-white border-0" data-testid="badge-score">
            Score: {score}
          </Badge>
          <Badge variant="secondary" className="text-lg px-4 py-2 bg-white/20 text-white border-0" data-testid="badge-time">
            Time: {timeLeft}s
          </Badge>
        </div>

        <div
          ref={gameAreaRef}
          className="relative aspect-square bg-green-700 rounded-lg overflow-hidden border-4 border-white/30"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent ${cellSize}%,
                rgba(255,255,255,0.1) ${cellSize}%,
                rgba(255,255,255,0.1) calc(${cellSize}% + 1px)
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent ${cellSize}%,
                rgba(255,255,255,0.1) ${cellSize}%,
                rgba(255,255,255,0.1) calc(${cellSize}% + 1px)
              )
            `,
          }}
        >
          {gameState === 'ready' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-bold text-white mb-4" data-testid="text-game-title">
                  Dribble Maze
                </h2>
                <p className="text-white/80 mb-6 px-4" data-testid="text-game-instructions">
                  Collect the stars while avoiding cones!
                  <br />
                  Use buttons below to move the ball.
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
                <h2 className="font-heading text-2xl font-bold text-white mb-2" data-testid="text-game-over">
                  Game Over!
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

          {cones.map(cone => (
            <motion.div
              key={cone.id}
              className="absolute"
              style={{
                left: `${cone.x * cellSize}%`,
                top: `${cone.y * cellSize}%`,
                width: `${cellSize}%`,
                height: `${cellSize}%`,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-3/4 h-3/4 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full shadow-lg" />
              </div>
            </motion.div>
          ))}

          {goals.map((goal, index) => (
            !collectedGoals.includes(index) && (
              <motion.div
                key={`goal-${index}`}
                className="absolute"
                style={{
                  left: `${goal.x * cellSize}%`,
                  top: `${goal.y * cellSize}%`,
                  width: `${cellSize}%`,
                  height: `${cellSize}%`,
                }}
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <div className="w-full h-full flex items-center justify-center text-2xl">
                  <div className="w-3/4 h-3/4 bg-gradient-to-br from-yellow-300 to-amber-500 rounded-full shadow-lg flex items-center justify-center">
                    <span className="text-yellow-900 font-bold text-sm">+20</span>
                  </div>
                </div>
              </motion.div>
            )
          ))}

          <motion.div
            className="absolute z-10"
            style={{
              width: `${cellSize}%`,
              height: `${cellSize}%`,
            }}
            animate={{
              left: `${ballPos.x * cellSize}%`,
              top: `${ballPos.y * cellSize}%`,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-4/5 h-4/5 bg-white rounded-full shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-100 to-gray-300" />
                <div className="absolute inset-2 border-2 border-gray-900/20 rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>

        {gameState === 'playing' && (
          <div className="mt-6 grid grid-cols-3 gap-2 max-w-[200px] mx-auto">
            <div />
            <Button
              size="icon"
              variant="secondary"
              onClick={() => moveBall(0, -1)}
              className="h-14 w-14 bg-white/20 hover:bg-white/30 text-white border-0"
              data-testid="button-move-up"
            >
              <ArrowUp className="w-6 h-6" />
            </Button>
            <div />
            <Button
              size="icon"
              variant="secondary"
              onClick={() => moveBall(-1, 0)}
              className="h-14 w-14 bg-white/20 hover:bg-white/30 text-white border-0"
              data-testid="button-move-left"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={() => moveBall(0, 1)}
              className="h-14 w-14 bg-white/20 hover:bg-white/30 text-white border-0"
              data-testid="button-move-down"
            >
              <ArrowDown className="w-6 h-6" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={() => moveBall(1, 0)}
              className="h-14 w-14 bg-white/20 hover:bg-white/30 text-white border-0"
              data-testid="button-move-right"
            >
              <ArrowRight className="w-6 h-6" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
