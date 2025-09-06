import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, Users, Clock } from "lucide-react";
import { Link } from "wouter";

interface TempleCardProps {
  temple: {
    id: string;
    name: string;
    nameHindi?: string;
    imageUrl?: string;
    rating?: string;
    crowdLevel?: string;
    waitTime?: number;
  };
}

export default function TempleCard({ temple }: TempleCardProps) {
  const getWalkingTime = () => {
    // Simulate walking time calculation
    return Math.floor(Math.random() * 20) + 5;
  };

  return (
    <Card className="rounded-xl border border-border temple-shadow overflow-hidden">
      <div className="flex">
        <img 
          src={temple.imageUrl || "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=96&h=96"} 
          alt={temple.name} 
          className="w-24 h-24 object-cover" 
        />
        
        <div className="flex-1 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="font-semibold text-foreground" data-testid={`text-temple-name-${temple.id}`}>
                {temple.name}
              </h4>
              {temple.nameHindi && (
                <p className="text-sm text-muted-foreground font-devanagari">
                  {temple.nameHindi}
                </p>
              )}
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3 text-yellow-500 fill-current" />
              <span className="text-sm font-medium">{temple.rating || "4.8"}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{getWalkingTime()} min walk</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span>{temple.crowdLevel || "moderate"} crowd</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Link href="/map">
              <Button size="sm" className="bg-primary text-primary-foreground" data-testid={`button-navigate-${temple.id}`}>
                Navigate
              </Button>
            </Link>
            <Link href="/ar">
              <Button size="sm" variant="secondary" data-testid={`button-ar-view-${temple.id}`}>
                AR View
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
