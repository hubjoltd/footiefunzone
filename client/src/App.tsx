import { Switch, Route, useLocation, Redirect } from 'wouter';
import { queryClient } from './lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Onboarding } from '@/components/onboarding';
import { BottomNav } from '@/components/bottom-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Link } from 'wouter';
import { Shield } from 'lucide-react';
import GamesPage from '@/pages/games';
import StickersPage from '@/pages/stickers';
import TrainingPage from '@/pages/training';
import GalleryPage from '@/pages/gallery';
import FactsPage from '@/pages/facts';
import PrivacyPage from '@/pages/privacy';

function AppContent() {
  const { progress, isLoaded, completeOnboarding } = useLocalStorage();
  const [location] = useLocation();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-emerald-400 animate-pulse" />
          <p className="text-muted-foreground font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (location === '/privacy') {
    return <PrivacyPage />;
  }

  if (!progress.hasCompletedOnboarding) {
    return <Onboarding onComplete={completeOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto">
          <h1 className="font-heading font-bold text-lg text-primary">
            Footie Sports
          </h1>
          <div className="flex items-center gap-2">
            <Link href="/privacy" className="p-2 rounded-full hover:bg-muted transition-colors" title="Privacy Policy" data-testid="link-privacy">
              <Shield className="w-5 h-5 text-muted-foreground" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto">
        <Switch>
          <Route path="/" component={() => <Redirect to="/games" />} />
          <Route path="/games" component={GamesPage} />
          <Route path="/stickers" component={StickersPage} />
          <Route path="/training" component={TrainingPage} />
          <Route path="/gallery" component={GalleryPage} />
          <Route path="/facts" component={FactsPage} />
          <Route>
            <div className="min-h-screen flex items-center justify-center p-4">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-bold mb-2">Page Not Found</h2>
                <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
              </div>
            </div>
          </Route>
        </Switch>
      </main>

      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
