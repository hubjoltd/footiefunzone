# Design Guidelines: Football Mini-Games Web Application

## Design Approach

**Reference-Based Approach**: Drawing inspiration from mobile sports apps like ESPN Fantasy, Nike Training Club, and Duolingo's gamified interface patterns. This creates an energetic, achievement-focused experience that balances playful gaming elements with clear information hierarchy.

## Core Design Principles

1. **Mobile-First Gaming Interface**: Optimized for touch interactions with thumb-friendly bottom navigation
2. **Achievement-Oriented**: Visual feedback for unlocks, completions, and progress
3. **Energetic Motion**: Celebratory micro-animations for achievements (sticker unlocks, high scores)
4. **Stadium Atmosphere**: Evoke football pitch textures and stadium energy through design elements

---

## Typography

**Font System**: 
- Primary: "Poppins" (headings, navigation, game UI) - bold, sporty, modern
- Secondary: "Inter" (body text, descriptions, stats)

**Hierarchy**:
- Hero/Onboarding Titles: 32px/40px, Bold (text-3xl/text-4xl)
- Section Headers: 24px/28px, Semibold (text-2xl)
- Card Titles: 18px/20px, Semibold (text-lg)
- Body Text: 16px, Regular (text-base)
- Captions/Metadata: 14px, Medium (text-sm)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Container padding: p-4 (mobile), p-6 (tablet+)
- Section spacing: space-y-8
- Card gaps: gap-4
- Component internal padding: p-4 to p-6

**Grid Systems**:
- Sticker Grid: grid-cols-3 md:grid-cols-4 lg:grid-cols-6
- Game Selection: grid-cols-1 md:grid-cols-3
- Fact Cards: Single column carousel on mobile, grid-cols-2 on desktop

---

## Component Library

### 1. Onboarding Screens
**Structure**: Full-viewport carousel (3 screens)
- Illustration area: Top 60% of viewport
- Text content: Centered, max-w-md
- Navigation dots: Centered, 16px circles with 8px gap
- CTA buttons: Full-width on mobile, max-w-xs centered on desktop
- Skip link: Top-right corner, text-sm

### 2. Bottom Navigation Bar
**Layout**: Fixed bottom, 5 equal-width icons
- Height: 72px with safe-area padding
- Icon size: 24px
- Label: 12px below icon, truncate at 1 line
- Active indicator: 3px top border or icon scale increase (110%)
- Icons: Games (⚽), Stickers (📖), Training (🎯), Gallery (🖼️), Facts (💡)

### 3. Game Cards
**Structure**: Rounded cards with stadium pitch texture overlay
- Aspect ratio: 16:9 or 4:3
- Game icon/illustration: Centered, 64px
- Title: Centered below icon, text-xl
- Best score badge: Top-right corner, rounded-full, px-3 py-1
- Tap area: Full card with subtle press state

### 4. Sticker Book Grid
**Organization**: Category tabs + grid layout
- Tabs: Horizontal scroll, pill-shaped (Players, Teams, Trophies, Special)
- Sticker cells: Square, aspect-square, rounded-lg
- Locked state: Grayscale filter + lock icon overlay
- Unlock animation: Scale-up + sparkle effect
- Rarity indicators: Corner ribbon (Common, Rare, Legendary)

### 5. Training Guide Cards
**Structure**: Expandable accordion or card list
- Header: Icon (32px) + Title + Chevron
- Collapsed: py-4, border-b
- Expanded: Illustration + numbered steps + tip callouts
- Difficulty badge: Beginner/Intermediate/Advanced pills

### 6. Gallery Items
**Layout**: Masonry grid for wallpapers
- Preview: Aspect-video thumbnails, rounded-lg
- Download button: Absolute bottom-right with blur background
- Full-screen preview: Modal with close button (top-right X)

### 7. Trivia/Fact Cards
**Design**: Swipeable card deck interface
- Card size: 90% viewport width, max-w-md, min-h-[400px]
- Front: Fact category icon + question/fact text (text-lg)
- Swipe indicators: Subtle arrows or dots
- Card stack effect: 2-3 cards visible beneath at reduced opacity and scale

---

## Images

### Hero/Onboarding Images
**Onboarding Screens**: Each screen features a full-width illustration
- Screen 1: Animated football player dribbling through cones (playful, colorful)
- Screen 2: Digital sticker collection showcase with glowing cards
- Screen 3: Training ground with drill markers and equipment

**Game Selection**: Each game card has a background image
- Dribble Maze: Top-down view of pitch with cone maze pattern
- Target Shooting: Goal net with target zones highlighted
- Free-Kick: Stadium perspective behind ball facing goal

**Sticker Book**: Individual sticker images for each collectible item (200+ total across categories)

**Gallery**: 20+ football wallpapers (stadiums, players in action, championship moments)

**No large hero image on main screens** - design focuses on card-based navigation and game interfaces.

---

## Responsive Behavior

**Mobile (base)**: Single column, bottom nav always visible
**Tablet (md:)**: 2-column grids where appropriate, maintain bottom nav
**Desktop (lg:)**: Convert bottom nav to sidebar (left, 72px → 240px width), multi-column grids

---

## Interaction Patterns

**Game Launch**: Tap card → brief loading animation → fullscreen game canvas
**Sticker Unlock**: Automated on game completion → flip animation → confetti effect
**Swipe Navigation**: Horizontal swipe for fact cards, onboarding, sticker categories
**Pull-to-refresh**: Not needed (offline app)
**Haptic Feedback**: Subtle on button taps, achievements (if device supports)

---

## Accessibility

- Minimum tap target: 44×44px
- ARIA labels for all icon-only navigation
- Keyboard navigation support for desktop users
- Focus indicators: 2px outline with offset
- Reduced motion preference: Disable celebratory animations, keep functional transitions