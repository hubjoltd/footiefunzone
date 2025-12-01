import { useLocation, Link } from 'wouter';
import { Gamepad2, BookOpen, Target, Image, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/games', icon: Gamepad2, label: 'Games' },
  { path: '/stickers', icon: BookOpen, label: 'Stickers' },
  { path: '/training', icon: Target, label: 'Training' },
  { path: '/gallery', icon: Image, label: 'Gallery' },
  { path: '/facts', icon: Lightbulb, label: 'Facts' },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border z-40 safe-area-pb">
      <div className="flex items-center justify-around h-[72px] max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.path || (location === '/' && item.path === '/games');
          const IconComponent = item.icon;

          return (
            <Link key={item.path} href={item.path}>
              <button
                className="flex flex-col items-center justify-center gap-1 px-3 py-2 min-w-[64px] relative"
                aria-label={item.label}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-b-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <motion.div
                  animate={{ scale: isActive ? 1.1 : 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <IconComponent
                    className={`w-6 h-6 transition-colors ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </motion.div>
                <span
                  className={`text-xs font-medium transition-colors ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
