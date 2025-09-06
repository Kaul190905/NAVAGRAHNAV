import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import BottomNav from "@/components/bottom-nav";
import TempleCard from "@/components/temple-card";
import EventCard from "@/components/event-card";
import { Link } from "wouter";
import { Bell, Settings, MapPin, Eye, BookOpen, Calendar } from "lucide-react";

export default function Home() {
  const { user } = useAuth();

  const { data: temples, isLoading: templesLoading } = useQuery({
    queryKey: ["/api/temples"],
  });

  const { data: upcomingEvents, isLoading: eventsLoading } = useQuery({
    queryKey: ["/api/events/upcoming"],
  });

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 9v11a1 1 0 001 1h18a1 1 0 001-1V9L12 2zm8 18H4v-9l8-6 8 6v9zm-8-7a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <div>
              <h2 className="font-semibold text-foreground">
                Welcome, {user.firstName || "Devotee"}
              </h2>
              <p className="text-sm text-muted-foreground">Ujjain, Madhya Pradesh</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" data-testid="button-notifications">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Quick Actions */}
        <section className="p-4">
          <div className="grid grid-cols-2 gap-3">
            <Link href="/map">
              <Button className="bg-primary text-primary-foreground p-4 rounded-xl h-auto justify-start temple-shadow w-full" data-testid="button-navigate">
                <MapPin className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Navigate</div>
                  <div className="text-sm opacity-90">Find Temples</div>
                </div>
              </Button>
            </Link>
            
            <Link href="/ar">
              <Button className="bg-secondary text-secondary-foreground p-4 rounded-xl h-auto justify-start temple-shadow w-full" data-testid="button-ar">
                <Eye className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">AR View</div>
                  <div className="text-sm opacity-90">Explore in AR</div>
                </div>
              </Button>
            </Link>
            
            <Link href="/stories">
              <Button className="bg-accent text-accent-foreground p-4 rounded-xl h-auto justify-start temple-shadow w-full" data-testid="button-stories">
                <BookOpen className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Stories</div>
                  <div className="text-sm opacity-90">Learn History</div>
                </div>
              </Button>
            </Link>
            
            <Link href="/events">
              <Button variant="outline" className="p-4 rounded-xl h-auto justify-start temple-shadow w-full" data-testid="button-events">
                <Calendar className="w-5 h-5 mr-3 text-primary" />
                <div className="text-left">
                  <div className="font-semibold">Events</div>
                  <div className="text-sm text-muted-foreground">Festivals & Rituals</div>
                </div>
              </Button>
            </Link>
          </div>
        </section>

        {/* Current Weather & Crowd Info */}
        <section className="px-4 mb-6">
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-4 border border-border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-foreground">Live Temple Conditions</h3>
              <span className="text-sm text-muted-foreground">Updated 2min ago</span>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl mb-1">☀️</div>
                <div className="text-sm font-medium">32°C</div>
                <div className="text-xs text-muted-foreground">Clear</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl mb-1 text-primary">👥</div>
                <div className="text-sm font-medium">Moderate</div>
                <div className="text-xs text-muted-foreground">Crowds</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl mb-1 text-accent">⏰</div>
                <div className="text-sm font-medium">15min</div>
                <div className="text-xs text-muted-foreground">Avg Wait</div>
              </div>
            </div>
          </Card>
        </section>

        {/* Nearby Temples */}
        <section className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Nearby Sacred Places</h3>
            <Link href="/map">
              <Button variant="link" size="sm" className="text-primary" data-testid="link-view-all-temples">
                View All
              </Button>
            </Link>
          </div>
          
          <div className="space-y-3">
            {templesLoading ? (
              <>
                <Skeleton className="h-24 w-full rounded-xl" />
                <Skeleton className="h-24 w-full rounded-xl" />
              </>
            ) : (
              temples?.slice(0, 2).map((temple: any) => (
                <TempleCard key={temple.id} temple={temple} />
              ))
            )}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Upcoming Events</h3>
            <Link href="/events">
              <Button variant="link" size="sm" className="text-primary" data-testid="link-view-all-events">
                View All
              </Button>
            </Link>
          </div>
          
          <div className="space-y-3">
            {eventsLoading ? (
              <>
                <Skeleton className="h-20 w-full rounded-xl" />
                <Skeleton className="h-20 w-full rounded-xl" />
              </>
            ) : (
              upcomingEvents?.slice(0, 2).map((event: any) => (
                <EventCard key={event.id} event={event} showRegister={false} />
              ))
            )}
          </div>
        </section>

        {/* Spiritual Content */}
        <section className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Daily Devotion</h3>
            <Link href="/stories">
              <Button variant="link" size="sm" className="text-primary" data-testid="link-more-devotion">
                More
              </Button>
            </Link>
          </div>
          
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl border border-border p-4">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-primary/20 p-2 rounded-lg">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Today's Mantra</h4>
                <p className="text-sm text-muted-foreground">Shiva Mantra</p>
              </div>
            </div>
            
            <Card className="rounded-lg p-3 mb-3">
              <p className="text-center text-lg font-devanagari text-foreground mb-2">
                ॐ नमः शिवाय
              </p>
              <p className="text-center text-sm text-muted-foreground">
                Om Namah Shivaya
              </p>
            </Card>
            
            <div className="flex items-center justify-center space-x-4">
              <Button className="bg-primary text-primary-foreground" data-testid="button-play-audio">
                <span className="mr-2">▶️</span>
                <span className="text-sm">Play Audio</span>
              </Button>
              <Button variant="secondary" data-testid="button-share-mantra">
                <span className="mr-2">📤</span>
                <span className="text-sm">Share</span>
              </Button>
            </div>
          </Card>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
