import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { X, Settings, Map } from "lucide-react";

export default function AR() {
  const [isARActive, setIsARActive] = useState(true);

  return (
    <div className="min-h-screen bg-black relative">
      {/* AR Camera View Placeholder */}
      <div className="absolute inset-0">
        {/* Simulated camera background */}
        <img 
          src="https://images.unsplash.com/photo-1566404791232-af9fe0ae8f8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=390&h=844" 
          alt="Street view with temple path" 
          className="w-full h-full object-cover" 
        />
        
        {/* AR Overlays */}
        {isARActive && (
          <div className="absolute inset-0">
            {/* Direction Arrow */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-primary/80 text-primary-foreground px-4 py-2 rounded-full flex items-center space-x-2 backdrop-blur-sm">
                <div className="text-xl">⬆️</div>
                <span className="font-medium">850m to Mahakaleshwar</span>
              </div>
            </div>
            
            {/* POI Markers */}
            <div className="absolute top-1/4 right-1/4 ar-overlay p-2 rounded-lg">
              <div className="text-center">
                <div className="text-xl mb-1">🚻</div>
                <div className="text-xs font-medium">Restroom</div>
                <div className="text-xs text-muted-foreground">200m</div>
              </div>
            </div>
            
            <div className="absolute bottom-1/3 left-1/4 ar-overlay p-2 rounded-lg">
              <div className="text-center">
                <div className="text-xl mb-1">🍽️</div>
                <div className="text-xs font-medium">Food Stall</div>
                <div className="text-xs text-muted-foreground">150m</div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* AR Controls */}
      <div className="absolute top-0 left-0 right-0 p-4 z-50">
        <div className="flex items-center justify-between">
          <Link href="/map">
            <Button size="icon" className="ar-overlay rounded-full" data-testid="button-close-ar">
              <X className="w-5 h-5" />
            </Button>
          </Link>
          
          <div className="ar-overlay px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-foreground">AR Navigation</span>
          </div>
          
          <Button size="icon" className="ar-overlay rounded-full" data-testid="button-ar-settings">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 z-50">
        <Card className="ar-overlay rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground">Mahakaleshwar Temple</h3>
            <div className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs">850m</div>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">
            Continue straight for 200m, then turn right at the main entrance.
          </p>
          
          <div className="flex items-center space-x-3">
            <Button className="flex-1 bg-primary text-primary-foreground" data-testid="button-continue-ar">
              Continue AR Guide
            </Button>
            <Link href="/map">
              <Button size="icon" variant="secondary" data-testid="button-map-view">
                <Map className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
