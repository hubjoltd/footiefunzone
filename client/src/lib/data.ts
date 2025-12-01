import type { Sticker, TrainingGuide, Wallpaper, FunFact } from './types';

export const stickers: Sticker[] = [
  // Players
  { id: 'p1', name: 'Golden Striker', category: 'players', rarity: 'legendary', imageIcon: 'star', unlocked: false },
  { id: 'p2', name: 'Midfield Maestro', category: 'players', rarity: 'rare', imageIcon: 'target', unlocked: false },
  { id: 'p3', name: 'Solid Defender', category: 'players', rarity: 'common', imageIcon: 'shield', unlocked: false },
  { id: 'p4', name: 'Agile Keeper', category: 'players', rarity: 'rare', imageIcon: 'hand', unlocked: false },
  { id: 'p5', name: 'Speed Demon', category: 'players', rarity: 'common', imageIcon: 'zap', unlocked: false },
  { id: 'p6', name: 'Playmaker', category: 'players', rarity: 'rare', imageIcon: 'brain', unlocked: false },
  { id: 'p7', name: 'Free Kick Master', category: 'players', rarity: 'legendary', imageIcon: 'crown', unlocked: false },
  { id: 'p8', name: 'Captain Leader', category: 'players', rarity: 'rare', imageIcon: 'flag', unlocked: false },
  // Teams
  { id: 't1', name: 'Champions FC', category: 'teams', rarity: 'legendary', imageIcon: 'trophy', unlocked: false },
  { id: 't2', name: 'United Warriors', category: 'teams', rarity: 'rare', imageIcon: 'shield', unlocked: false },
  { id: 't3', name: 'City Stars', category: 'teams', rarity: 'common', imageIcon: 'star', unlocked: false },
  { id: 't4', name: 'Royal Blues', category: 'teams', rarity: 'rare', imageIcon: 'crown', unlocked: false },
  { id: 't5', name: 'Red Devils', category: 'teams', rarity: 'common', imageIcon: 'flame', unlocked: false },
  { id: 't6', name: 'Galactic XI', category: 'teams', rarity: 'legendary', imageIcon: 'sparkles', unlocked: false },
  // Trophies
  { id: 'tr1', name: 'World Cup', category: 'trophies', rarity: 'legendary', imageIcon: 'trophy', unlocked: false },
  { id: 'tr2', name: 'Champions League', category: 'trophies', rarity: 'legendary', imageIcon: 'award', unlocked: false },
  { id: 'tr3', name: 'League Title', category: 'trophies', rarity: 'rare', imageIcon: 'medal', unlocked: false },
  { id: 'tr4', name: 'Cup Winner', category: 'trophies', rarity: 'common', imageIcon: 'trophy', unlocked: false },
  { id: 'tr5', name: 'Golden Boot', category: 'trophies', rarity: 'rare', imageIcon: 'boot', unlocked: false },
  { id: 'tr6', name: 'Ballon d\'Or', category: 'trophies', rarity: 'legendary', imageIcon: 'sparkles', unlocked: false },
  // Special
  { id: 's1', name: 'Perfect Hat-trick', category: 'special', rarity: 'legendary', imageIcon: 'hat', unlocked: false },
  { id: 's2', name: 'Bicycle Kick', category: 'special', rarity: 'rare', imageIcon: 'bicycle', unlocked: false },
  { id: 's3', name: 'Last Minute Goal', category: 'special', rarity: 'common', imageIcon: 'clock', unlocked: false },
  { id: 's4', name: 'Clean Sheet', category: 'special', rarity: 'common', imageIcon: 'shield', unlocked: false },
  { id: 's5', name: 'Comeback King', category: 'special', rarity: 'rare', imageIcon: 'undo', unlocked: false },
  { id: 's6', name: 'Derby Day Hero', category: 'special', rarity: 'legendary', imageIcon: 'flame', unlocked: false },
];

export const trainingGuides: TrainingGuide[] = [
  {
    id: 'tg1',
    title: 'Basic Ball Control',
    category: 'dribbling',
    difficulty: 'beginner',
    steps: [
      'Start with the ball at your feet, standing still',
      'Use the inside of your foot to gently tap the ball',
      'Keep your eyes on the ball while moving slowly',
      'Practice alternating between left and right foot',
      'Gradually increase speed as you gain confidence'
    ],
    tip: 'Keep the ball close to your feet - imagine it\'s attached by an invisible string!'
  },
  {
    id: 'tg2',
    title: 'Cone Dribbling',
    category: 'dribbling',
    difficulty: 'intermediate',
    steps: [
      'Set up 5-6 cones in a straight line, 1 meter apart',
      'Dribble through the cones using only your right foot',
      'Return using only your left foot',
      'Now try using alternating feet',
      'Time yourself and try to beat your record'
    ],
    tip: 'Keep your body low and balanced, use small touches for better control.'
  },
  {
    id: 'tg3',
    title: 'Power Shooting',
    category: 'shooting',
    difficulty: 'beginner',
    steps: [
      'Place the ball on the ground, step back 3 paces',
      'Plant your non-kicking foot next to the ball',
      'Swing your kicking leg through the center of the ball',
      'Follow through with your leg pointing at the target',
      'Land on your kicking foot for balance'
    ],
    tip: 'Lock your ankle and hit the ball with your laces for maximum power!'
  },
  {
    id: 'tg4',
    title: 'Finesse Shots',
    category: 'shooting',
    difficulty: 'intermediate',
    steps: [
      'Approach the ball at a 45-degree angle',
      'Use the inside of your foot to curl the ball',
      'Lean slightly away from the ball as you strike',
      'Aim for the far corner of the goal',
      'Practice from different positions around the box'
    ],
    tip: 'Wrap your foot around the ball to create spin - think of it like opening a door!'
  },
  {
    id: 'tg5',
    title: 'Short Passing',
    category: 'passing',
    difficulty: 'beginner',
    steps: [
      'Face your target and plant your non-kicking foot',
      'Use the inside of your foot to push the ball',
      'Keep your ankle firm and follow through',
      'The ball should roll along the ground smoothly',
      'Practice with a partner, increasing distance gradually'
    ],
    tip: 'Accuracy over power! A good pass finds the teammate\'s feet perfectly.'
  },
  {
    id: 'tg6',
    title: 'Long Ball Technique',
    category: 'passing',
    difficulty: 'advanced',
    steps: [
      'Take a longer run-up than for short passes',
      'Strike under the ball with your laces',
      'Lean back slightly as you strike',
      'Follow through high for more height',
      'Practice hitting specific targets at distance'
    ],
    tip: 'Think of scooping the ball into the air like a golf chip shot!'
  },
  {
    id: 'tg7',
    title: '1v1 Defending',
    category: 'defending',
    difficulty: 'intermediate',
    steps: [
      'Stay on your toes, knees slightly bent',
      'Position yourself between attacker and goal',
      'Don\'t commit too early - be patient',
      'Watch the ball, not the attacker\'s body',
      'Time your tackle when they take a heavy touch'
    ],
    tip: 'Stay goal-side and force the attacker to their weaker foot!'
  },
  {
    id: 'tg8',
    title: 'Heading the Ball',
    category: 'defending',
    difficulty: 'beginner',
    steps: [
      'Keep your eyes on the ball at all times',
      'Use your forehead to make contact',
      'Tense your neck muscles on impact',
      'Attack the ball, don\'t let it hit you',
      'Practice with soft balls before using match balls'
    ],
    tip: 'Head through the ball and direct it where you want it to go!'
  },
  {
    id: 'tg9',
    title: 'Agility Ladder Drills',
    category: 'fitness',
    difficulty: 'beginner',
    steps: [
      'Set up an agility ladder on the ground',
      'Start with simple two-feet-in-each-box steps',
      'Progress to one-foot-per-box running',
      'Try lateral movements and crossovers',
      'Do 5 sets with 30 seconds rest between'
    ],
    tip: 'Quick feet win games! Focus on light, fast touches on the ground.'
  },
  {
    id: 'tg10',
    title: 'Sprint Intervals',
    category: 'fitness',
    difficulty: 'advanced',
    steps: [
      'Mark out 40 meters on a field or track',
      'Sprint at maximum effort to the end',
      'Jog back slowly to recover',
      'Repeat 10 times with full recovery',
      'Do this workout twice per week'
    ],
    tip: 'Football is about repeated sprints - train your body to recover quickly!'
  },
];

export const wallpapers: Wallpaper[] = [
  { id: 'w1', title: 'Stadium Lights', category: 'stadiums', gradient: 'from-emerald-600 via-green-500 to-lime-400', iconType: 'stadium' },
  { id: 'w2', title: 'Golden Hour Pitch', category: 'stadiums', gradient: 'from-amber-500 via-orange-400 to-yellow-300', iconType: 'stadium' },
  { id: 'w3', title: 'Night Match', category: 'stadiums', gradient: 'from-slate-900 via-blue-900 to-indigo-800', iconType: 'stadium' },
  { id: 'w4', title: 'Bicycle Kick', category: 'action', gradient: 'from-red-600 via-rose-500 to-pink-400', iconType: 'player' },
  { id: 'w5', title: 'Header Goal', category: 'action', gradient: 'from-blue-600 via-cyan-500 to-teal-400', iconType: 'goal' },
  { id: 'w6', title: 'Sliding Tackle', category: 'action', gradient: 'from-orange-600 via-amber-500 to-yellow-400', iconType: 'player' },
  { id: 'w7', title: 'Trophy Lift', category: 'moments', gradient: 'from-yellow-500 via-amber-400 to-orange-300', iconType: 'trophy' },
  { id: 'w8', title: 'Celebration', category: 'moments', gradient: 'from-purple-600 via-violet-500 to-fuchsia-400', iconType: 'player' },
  { id: 'w9', title: 'Final Whistle', category: 'moments', gradient: 'from-green-600 via-emerald-500 to-teal-400', iconType: 'ball' },
  { id: 'w10', title: 'Pitch Pattern', category: 'abstract', gradient: 'from-emerald-700 via-green-600 to-lime-500', iconType: 'ball' },
  { id: 'w11', title: 'Football Geometry', category: 'abstract', gradient: 'from-slate-700 via-gray-600 to-zinc-500', iconType: 'ball' },
  { id: 'w12', title: 'Goal Net', category: 'abstract', gradient: 'from-sky-600 via-blue-500 to-indigo-400', iconType: 'goal' },
];

export const funFacts: FunFact[] = [
  {
    id: 'f1',
    category: 'history',
    title: 'The First World Cup',
    fact: 'The first FIFA World Cup was held in Uruguay in 1930. Only 13 teams participated, and Uruguay won the tournament by beating Argentina 4-2 in the final!'
  },
  {
    id: 'f2',
    category: 'history',
    title: 'Football\'s Oldest Club',
    fact: 'Sheffield FC, founded in 1857 in England, is recognized as the oldest football club in the world still in existence today.'
  },
  {
    id: 'f3',
    category: 'records',
    title: 'Most Goals Ever',
    fact: 'The highest-scoring football match ever recorded was a 149-0 victory by AS Adema over SO l\'Emyrne in Madagascar in 2002. The losing team scored own goals in protest!'
  },
  {
    id: 'f4',
    category: 'records',
    title: 'Fastest Goal',
    fact: 'The fastest goal in football history was scored by Nawaf Al-Abed in just 2.4 seconds after kick-off in a Saudi Arabia league match in 2009.'
  },
  {
    id: 'f5',
    category: 'legends',
    title: 'The Complete Forward',
    fact: 'Pele is the only player to have won three FIFA World Cups as a player - in 1958, 1962, and 1970 with Brazil.'
  },
  {
    id: 'f6',
    category: 'legends',
    title: 'The Flying Dutchman',
    fact: 'Johan Cruyff invented the famous "Cruyff Turn" during the 1974 World Cup, a move that is still taught to young players around the world today.'
  },
  {
    id: 'f7',
    category: 'rules',
    title: 'The Offside Rule',
    fact: 'The offside rule was introduced in 1866 to prevent "goal-hanging" - players simply standing near the opponent\'s goal waiting for the ball.'
  },
  {
    id: 'f8',
    category: 'rules',
    title: 'Red and Yellow Cards',
    fact: 'Red and yellow cards were introduced at the 1970 World Cup. The idea came from traffic lights - yellow means caution, red means stop!'
  },
  {
    id: 'f9',
    category: 'stadiums',
    title: 'The Largest Stadium',
    fact: 'The Rungrado 1st of May Stadium in North Korea is the largest football stadium in the world, with a capacity of 114,000 spectators.'
  },
  {
    id: 'f10',
    category: 'stadiums',
    title: 'Theatre of Dreams',
    fact: 'Old Trafford, home of Manchester United, is nicknamed "The Theatre of Dreams" - a name coined by Bobby Charlton in the 1990s.'
  },
  {
    id: 'f11',
    category: 'history',
    title: 'Christmas Truce Match',
    fact: 'During World War I in 1914, British and German soldiers famously stopped fighting on Christmas Day to play a friendly football match in No Man\'s Land.'
  },
  {
    id: 'f12',
    category: 'records',
    title: 'The Marathon Match',
    fact: 'The longest football match ever played lasted 169 hours (over 7 days) and was completed in the UK in 2016 to raise money for charity.'
  },
];

export const gameInfo = {
  dribbleMaze: {
    id: 'dribble-maze',
    name: 'Dribble Maze',
    description: 'Navigate through the cones without touching them!',
    instructions: 'Use arrow keys or swipe to move the ball through the maze. Avoid the cones!',
  },
  targetShooting: {
    id: 'target-shooting',
    name: 'Target Practice',
    description: 'Hit the targets to score points!',
    instructions: 'Click or tap on the targets before they disappear. Score as many points as possible!',
  },
  freeKick: {
    id: 'free-kick',
    name: 'Free Kick Challenge',
    description: 'Bend it like the pros!',
    instructions: 'Aim and power your shot to score past the wall and goalkeeper!',
  },
};
