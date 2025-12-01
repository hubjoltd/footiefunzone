import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Trophy, Target, Dribbble, Goal, X, Sparkles } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { gameInfo, stickers } from '@/lib/data';
import { DribbleMazeGame } from '@/components/games/dribble-maze';
import { TargetShootingGame } from '@/components/games/target-shooting';
import { FreeKickGame } from '@/components/games/free-kick';

type GameType = 'dribble-maze' | 'target-shooting' | 'free-kick' | null;

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<GameType>(null);
  const [showReward, setShowReward] = useState(false);
  const [rewardSticker, setRewardSticker] = useState<string | null>(null);
  const { getHighScore, updateGameScore, unlockSticker, isStickerUnlocked } = useLocalStorage();

  const handleGameEnd = (gameId: string, score: number) => {
    updateGameScore(gameId, score);
    
    const lockedStickers = stickers.filter(s => !isStickerUnlocked(s.id));
    if (lockedStickers.length > 0 && score >= 20) {
      const randomSticker = lockedStickers[Math.floor(Math.random() * lockedStickers.length)];
      unlockSticker(randomSticker.id);
      setRewardSticker(randomSticker.name);
      setShowReward(true);
    }
    
    setActiveGame(null);
  };

  const games = [
    {
      ...gameInfo.dribbleMaze,
      icon: Dribbble,
      gradient: 'from-emerald-500 to-green-600',
      pattern: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 40%)',
    },
    {
      ...gameInfo.targetShooting,
      icon: Target,
      gradient: 'from-amber-500 to-orange-600',
      pattern: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15) 0%, transparent 40%)',
    },
    {
      ...gameInfo.freeKick,
      icon: Goal,
      gradient: 'from-blue-500 to-indigo-600',
      pattern: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 40%)',
    },
  ];

  if (activeGame) {
    return (
      <div className="fixed inset-0 bg-background z-50">
        <div className="absolute top-4 left-4 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setActiveGame(null)}
            className="rounded-full bg-background/80 backdrop-blur"
            data-testid="button-exit-game"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        {activeGame === 'dribble-maze' && (
          <DribbleMazeGame onEnd={(score) => handleGameEnd('dribble-maze', score)} />
        )}
        {activeGame === 'target-shooting' && (
          <TargetShootingGame onEnd={(score) => handleGameEnd('target-shooting', score)} />
        )}
        {activeGame === 'free-kick' && (
          <FreeKickGame onEnd={(score) => handleGameEnd('free-kick', score)} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 pt-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-heading text-3xl font-bold mb-2" data-testid="text-games-title">
          Mini Games
        </h1>
        <p className="text-muted-foreground">
          Challenge yourself and earn stickers!
        </p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        {games.map((game, index) => {
          const highScore = getHighScore(game.id);
          const IconComponent = game.icon;

          return (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer"
                onClick={() => setActiveGame(game.id as GameType)}
                data-testid={`card-game-${game.id}`}
              >
                <div
                  className={`relative aspect-[16/10] bg-gradient-to-br ${game.gradient} p-6 flex flex-col items-center justify-center`}
                  style={{ background: game.pattern }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${game.gradient} opacity-90`} />
                  
                  {highScore > 0 && (
                    <Badge
                      variant="secondary"
                      className="absolute top-3 right-3 z-10 bg-white/20 text-white border-0"
                    >
                      <Trophy className="w-3 h-3 mr-1" />
                      {highScore}
                    </Badge>
                  )}
                  
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative z-10"
                  >
                    <IconComponent className="w-16 h-16 md:w-20 md:h-20 text-white" strokeWidth={1.5} />
                  </motion.div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-heading font-semibold text-lg mb-1">
                    {game.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {game.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowReward(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="bg-card rounded-xl p-8 max-w-sm w-full text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center"
              >
                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>
              
              <h2 className="font-heading text-2xl font-bold mb-2">
                New Sticker Unlocked!
              </h2>
              <p className="text-muted-foreground mb-6">
                You earned: <span className="text-foreground font-medium">{rewardSticker}</span>
              </p>
              
              <Button onClick={() => setShowReward(false)} className="w-full" data-testid="button-close-reward">
                Awesome!
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
