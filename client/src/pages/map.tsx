import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BottomNav from "@/components/bottom-nav";
import { Link } from "wouter";
import { ArrowLeft, Eye, Search, Navigation, Users, Thermometer } from "lucide-react";

export default function Map() {
  const [selectedTemple, setSelectedTemple] = useState<any>(null);

  const { data: temples, isLoading } = useQuery({
    queryKey: ["/api/temples"],
  });

  useEffect(() => {
    if (temples && temples.length > 0 && !selectedTemple) {
      setSelectedTemple(temples[0]);
    }
  }, [temples, selectedTemple]);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Map Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" className="flex items-center space-x-2" data-testid="button-back">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium">Back</span>
          </Button>
        </Link>
        
        <div className="flex items-center space-x-2">
          <Link href="/ar">
            <Button size="icon" className="bg-primary/10 text-primary" data-testid="button-ar-mode">
              <Eye className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" data-testid="button-search">
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Map Container */}
      <div className="relative h-96 bg-muted">
        {/* Placeholder for Google Maps integration */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
          <div className="text-center">
            <div className="text-4xl mb-2">🗺️</div>
            <p className="text-muted-foreground">Interactive Map Loading...</p>
            <p className="text-xs text-muted-foreground mt-1">Google Maps Integration</p>
          </div>
        </div>
        
        {/* AR Toggle Button */}
        <Link href="/ar">
          <Button className="absolute top-4 right-4 bg-primary text-primary-foreground temple-shadow" data-testid="button-toggle-ar">
            <Eye className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">AR Mode</span>
          </Button>
        </Link>
        
        {/* Navigation Info */}
        {selectedTemple && (
          <Card className="absolute bottom-4 left-4 right-4 rounded-xl border border-border p-4 temple-shadow">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold text-foreground">{selectedTemple.name}</h3>
                <p className="text-sm text-muted-foreground font-devanagari">
                  {selectedTemple.nameHindi}
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary">12 min</div>
                <div className="text-xs text-muted-foreground">Walking</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
              <div className="flex items-center space-x-1">
                <Navigation className="w-3 h-3" />
                <span>850 m</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-3 h-3" />
                <span>{selectedTemple.crowdLevel} crowds</span>
              </div>
              <div className="flex items-center space-x-1">
                <Thermometer className="w-3 h-3" />
                <span>32°C</span>
              </div>
            </div>
            
            <Button className="w-full bg-primary text-primary-foreground" data-testid="button-start-navigation">
              Start Navigation
            </Button>
          </Card>
        )}
      </div>

      {/* Nearby Facilities */}
      <section className="p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">Nearby Facilities</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <Card className="border border-border rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🚻</div>
            <div className="font-medium text-foreground">Restrooms</div>
            <div className="text-xs text-muted-foreground">2 min walk</div>
          </Card>
          
          <Card className="border border-border rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🍽️</div>
            <div className="font-medium text-foreground">Food Court</div>
            <div className="text-xs text-muted-foreground">5 min walk</div>
          </Card>
          
          <Card className="border border-border rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🩹</div>
            <div className="font-medium text-foreground">First Aid</div>
            <div className="text-xs text-muted-foreground">3 min walk</div>
          </Card>
          
          <Card className="border border-border rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🅿️</div>
            <div className="font-medium text-foreground">Parking</div>
            <div className="text-xs text-muted-foreground">10 min walk</div>
          </Card>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
