import { useState, useEffect, useCallback } from 'react';
import type { UserProgress, GameScore } from '@/lib/types';

const STORAGE_KEY = 'footie_sports_progress';

const defaultProgress: UserProgress = {
  hasCompletedOnboarding: false,
  unlockedStickers: [],
  gameScores: [],
  favoriteWallpapers: [],
};

export function useLocalStorage() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setProgress(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
    setIsLoaded(true);
  }, []);

  const saveProgress = useCallback((newProgress: UserProgress) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
      setProgress(newProgress);
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  }, []);

  const completeOnboarding = useCallback(() => {
    const newProgress = { ...progress, hasCompletedOnboarding: true };
    saveProgress(newProgress);
  }, [progress, saveProgress]);

  const unlockSticker = useCallback((stickerId: string) => {
    if (!progress.unlockedStickers.includes(stickerId)) {
      const newProgress = {
        ...progress,
        unlockedStickers: [...progress.unlockedStickers, stickerId],
      };
      saveProgress(newProgress);
    }
  }, [progress, saveProgress]);

  const updateGameScore = useCallback((gameId: string, score: number) => {
    const existingIndex = progress.gameScores.findIndex(g => g.gameId === gameId);
    const newScore: GameScore = {
      gameId,
      highScore: score,
      lastPlayed: new Date().toISOString(),
    };

    let newScores: GameScore[];
    if (existingIndex >= 0) {
      newScores = [...progress.gameScores];
      if (score > newScores[existingIndex].highScore) {
        newScores[existingIndex] = newScore;
      } else {
        newScores[existingIndex] = {
          ...newScores[existingIndex],
          lastPlayed: newScore.lastPlayed,
        };
      }
    } else {
      newScores = [...progress.gameScores, newScore];
    }

    saveProgress({ ...progress, gameScores: newScores });
  }, [progress, saveProgress]);

  const toggleFavoriteWallpaper = useCallback((wallpaperId: string) => {
    const isFavorite = progress.favoriteWallpapers.includes(wallpaperId);
    const newFavorites = isFavorite
      ? progress.favoriteWallpapers.filter(id => id !== wallpaperId)
      : [...progress.favoriteWallpapers, wallpaperId];
    
    saveProgress({ ...progress, favoriteWallpapers: newFavorites });
  }, [progress, saveProgress]);

  const getHighScore = useCallback((gameId: string) => {
    return progress.gameScores.find(g => g.gameId === gameId)?.highScore || 0;
  }, [progress]);

  const isStickerUnlocked = useCallback((stickerId: string) => {
    return progress.unlockedStickers.includes(stickerId);
  }, [progress]);

  const isWallpaperFavorite = useCallback((wallpaperId: string) => {
    return progress.favoriteWallpapers.includes(wallpaperId);
  }, [progress]);

  return {
    progress,
    isLoaded,
    completeOnboarding,
    unlockSticker,
    updateGameScore,
    toggleFavoriteWallpaper,
    getHighScore,
    isStickerUnlocked,
    isWallpaperFavorite,
  };
}
