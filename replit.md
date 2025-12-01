# Footie Sports - Football Mini-Games & Collectibles

## Project Overview
A football-themed web application featuring offline mini-games, digital sticker collection, training guides, wallpapers, and fun facts. The app is fully offline-capable with no data collection - all progress is stored locally in the browser.

## Current State
The MVP is complete with the following features:
- Onboarding flow with 3 swipeable screens
- Bottom navigation with 5 tabs (Games, Stickers, Training, Gallery, Facts)
- 3 playable mini-games (Dribble Maze, Target Shooting, Free Kick Challenge)
- Digital sticker book with 24 collectible stickers across 4 categories
- Training guides with 10 skill tutorials
- Wallpaper gallery with 12 downloadable backgrounds
- Fun facts section with 12 football trivia cards
- Dark/light theme toggle
- Local storage persistence for progress

## Tech Stack
- **Frontend**: React 18 with TypeScript
- **Routing**: Wouter
- **Styling**: Tailwind CSS + Shadcn UI components
- **Animations**: Framer Motion
- **State Management**: React Query + Local Storage
- **Backend**: Express.js (minimal, for serving static assets)
- **Build**: Vite

## Project Structure
```
client/
├── src/
│   ├── components/
│   │   ├── games/           # Mini-game components
│   │   │   ├── dribble-maze.tsx
│   │   │   ├── target-shooting.tsx
│   │   │   └── free-kick.tsx
│   │   ├── ui/              # Shadcn UI components
│   │   ├── bottom-nav.tsx   # Bottom navigation bar
│   │   ├── onboarding.tsx   # Onboarding carousel
│   │   └── theme-toggle.tsx # Dark/light mode toggle
│   ├── hooks/
│   │   ├── use-local-storage.ts  # Progress persistence
│   │   └── use-toast.ts
│   ├── lib/
│   │   ├── data.ts          # Static data (stickers, guides, facts)
│   │   ├── types.ts         # TypeScript interfaces
│   │   └── utils.ts
│   ├── pages/
│   │   ├── games.tsx        # Games selection page
│   │   ├── stickers.tsx     # Sticker book page
│   │   ├── training.tsx     # Training guides page
│   │   ├── gallery.tsx      # Wallpapers gallery page
│   │   └── facts.tsx        # Fun facts page
│   ├── App.tsx              # Main app with routing
│   ├── index.css            # Global styles + Tailwind
│   └── main.tsx             # Entry point
server/
├── index.ts                 # Express server entry
├── routes.ts                # API routes (minimal)
└── storage.ts               # Storage interface (unused)
```

## Key Features

### Mini-Games
- **Dribble Maze**: Navigate a ball through cones to collect stars (keyboard/touch)
- **Target Shooting**: Click/tap targets before they disappear (combo system)
- **Free Kick**: Aim and shoot past the goalkeeper (power timing)

### Sticker Book
- 24 stickers across 4 categories (Players, Teams, Trophies, Special)
- 3 rarity levels (Common, Rare, Legendary)
- Stickers unlock randomly when scoring 50+ points in games
- Progress persisted in local storage

### Training Guides
- 10 skill tutorials across 5 categories
- Step-by-step instructions with pro tips
- Difficulty levels (Beginner, Intermediate, Advanced)

### Gallery
- 12 gradient wallpapers with football themes
- Download as PNG functionality
- Favorites system

### Fun Facts
- 12 trivia cards with swipeable interface
- Category filters (History, Records, Legends, Rules, Stadiums)
- Shuffle functionality

## Local Storage
All user data is stored in `localStorage` under the key `footie_sports_progress`:
- `hasCompletedOnboarding`: Boolean
- `unlockedStickers`: Array of sticker IDs
- `gameScores`: Array of game high scores
- `favoriteWallpapers`: Array of wallpaper IDs

Theme preference is stored separately under `footie_theme`.

## Design System
- **Primary Color**: Emerald green (HSL: 142 72% 42%)
- **Secondary Color**: Amber/orange (HSL: 35 95% 55%)
- **Accent Color**: Blue (HSL: 210 80% 50%)
- **Fonts**: Poppins (headings), Inter (body)
- **Border Radius**: 6px (md), 9px (lg)

## Running the App
The app runs on port 5000 with `npm run dev`. The Vite dev server handles hot reloading.

## Recent Changes
- Initial MVP implementation (Dec 1, 2025)
- Created all 5 main sections with bottom navigation
- Implemented 3 playable mini-games with scoring
- Added sticker unlock system tied to game performance
- Created training guides and fun facts content
- Implemented wallpaper gallery with download feature
- Added dark/light theme support
