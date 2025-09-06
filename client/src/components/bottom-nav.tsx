import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Home, MapPin, Eye, Calendar, User } from "lucide-react";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/map", icon: MapPin, label: "Map" },
    { href: "/ar", icon: Eye, label: "AR" },
    { href: "/events", icon: Calendar, label: "Events" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 bg-card border-t border-border w-full max-w-[390px] z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = location === href;
          return (
            <Link key={href} href={href}>
              <Button
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg ${
                  isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
                }`}
                data-testid={`nav-${label.toLowerCase()}`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </Button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
