export interface GameScore {
  gameId: string;
  highScore: number;
  lastPlayed: string;
}

export interface Sticker {
  id: string;
  name: string;
  category: 'players' | 'teams' | 'trophies' | 'special';
  rarity: 'common' | 'rare' | 'legendary';
  imageIcon: string;
  unlocked: boolean;
}

export interface TrainingGuide {
  id: string;
  title: string;
  category: 'dribbling' | 'shooting' | 'passing' | 'defending' | 'fitness';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  steps: string[];
  tip: string;
}

export interface Wallpaper {
  id: string;
  title: string;
  category: 'stadiums' | 'action' | 'moments' | 'abstract';
  gradient: string;
  iconType: 'trophy' | 'ball' | 'stadium' | 'goal' | 'player';
}

export interface FunFact {
  id: string;
  category: 'history' | 'records' | 'legends' | 'rules' | 'stadiums';
  title: string;
  fact: string;
}

export interface UserProgress {
  hasCompletedOnboarding: boolean;
  unlockedStickers: string[];
  gameScores: GameScore[];
  favoriteWallpapers: string[];
}
