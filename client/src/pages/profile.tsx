import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import BottomNav from "@/components/bottom-nav";
import { 
  Heart, 
  Route, 
  CalendarCheck, 
  Languages, 
  Eye, 
  Bell, 
  Shield, 
  HelpCircle, 
  Info,
  ChevronRight 
} from "lucide-react";

export default function Profile() {
  const { user } = useAuth();

  const { data: favorites, isLoading: favoritesLoading } = useQuery({
    queryKey: ["/api/user/favorites"],
  });

  const { data: visits, isLoading: visitsLoading } = useQuery({
    queryKey: ["/api/user/visits"],
  });

  const { data: userEvents, isLoading: eventsLoading } = useQuery({
    queryKey: ["/api/user/events"],
  });

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Profile Header */}
      <header className="spiritual-gradient p-6 text-primary-foreground">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            {user.profileImageUrl ? (
              <img 
                src={user.profileImageUrl} 
                alt="Profile" 
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <div className="text-2xl">👤</div>
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold">
              {user.firstName && user.lastName 
                ? `${user.firstName} ${user.lastName}` 
                : user.firstName || "Devoted Pilgrim"}
            </h2>
            <p className="opacity-90 font-devanagari">भक्त यात्री</p>
            <p className="text-sm opacity-75">Member since March 2024</p>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="p-4 -mt-6">
        <div className="grid grid-cols-3 gap-3">
          <Card className="border border-border rounded-xl p-4 text-center temple-shadow">
            <div className="text-2xl font-bold text-primary" data-testid="text-temples-visited">
              {visitsLoading ? <Skeleton className="h-6 w-8 mx-auto" /> : visits?.length || 0}
            </div>
            <div className="text-xs text-muted-foreground">Temples Visited</div>
          </Card>
          <Card className="border border-border rounded-xl p-4 text-center temple-shadow">
            <div className="text-2xl font-bold text-secondary" data-testid="text-events-attended">
              {eventsLoading ? <Skeleton className="h-6 w-8 mx-auto" /> : userEvents?.length || 0}
            </div>
            <div className="text-xs text-muted-foreground">Events Attended</div>
          </Card>
          <Card className="border border-border rounded-xl p-4 text-center temple-shadow">
            <div className="text-2xl font-bold text-accent" data-testid="text-favorites-count">
              {favoritesLoading ? <Skeleton className="h-6 w-8 mx-auto" /> : favorites?.length || 0}
            </div>
            <div className="text-xs text-muted-foreground">Favorites</div>
          </Card>
        </div>
      </section>

      {/* Profile Options */}
      <section className="p-4">
        <div className="space-y-3">
          <Card className="border border-border rounded-xl overflow-hidden">
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto"
              data-testid="button-favorite-temples"
            >
              <div className="flex items-center space-x-3">
                <Heart className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">Favorite Temples</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto border-t border-border"
              data-testid="button-saved-routes"
            >
              <div className="flex items-center space-x-3">
                <Route className="w-5 h-5 text-secondary" />
                <span className="font-medium text-foreground">Saved Routes</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto border-t border-border"
              data-testid="button-event-history"
            >
              <div className="flex items-center space-x-3">
                <CalendarCheck className="w-5 h-5 text-accent" />
                <span className="font-medium text-foreground">Event History</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
          </Card>
          
          <Card className="border border-border rounded-xl overflow-hidden">
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto"
              data-testid="button-language-settings"
            >
              <div className="flex items-center space-x-3">
                <Languages className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">Language Settings</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">English</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto border-t border-border"
              data-testid="button-ar-preferences"
            >
              <div className="flex items-center space-x-3">
                <Eye className="w-5 h-5 text-secondary" />
                <span className="font-medium text-foreground">AR Preferences</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto border-t border-border"
              data-testid="button-notifications"
            >
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-accent" />
                <span className="font-medium text-foreground">Notifications</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
          </Card>
          
          <Card className="border border-border rounded-xl overflow-hidden">
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto"
              data-testid="button-privacy-security"
            >
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">Privacy & Security</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto border-t border-border"
              data-testid="button-help-support"
            >
              <div className="flex items-center space-x-3">
                <HelpCircle className="w-5 h-5 text-secondary" />
                <span className="font-medium text-foreground">Help & Support</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full p-4 justify-between h-auto border-t border-border"
              data-testid="button-about-app"
            >
              <div className="flex items-center space-x-3">
                <Info className="w-5 h-5 text-accent" />
                <span className="font-medium text-foreground">About App</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Button>
          </Card>
          
          <Button 
            variant="outline" 
            className="w-full bg-accent/10 text-accent border-accent/20"
            onClick={() => window.location.href = '/api/logout'}
            data-testid="button-sign-out"
          >
            Sign Out
          </Button>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
