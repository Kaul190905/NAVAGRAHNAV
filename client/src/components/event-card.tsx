import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Calendar, Clock, Users } from "lucide-react";

interface EventCardProps {
  event: {
    id: string;
    title: string;
    titleHindi?: string;
    description?: string;
    startTime: string;
    endTime: string;
    category?: string;
    isLive?: boolean;
    currentAttendees?: number;
    maxAttendees?: number;
  };
  showRegister?: boolean;
  isLive?: boolean;
}

export default function EventCard({ event, showRegister = false, isLive = false }: EventCardProps) {
  const [isRegistered, setIsRegistered] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const registerMutation = useMutation({
    mutationFn: async () => {
      if (isRegistered) {
        await apiRequest("DELETE", `/api/user/events/${event.id}/register`);
      } else {
        await apiRequest("POST", `/api/user/events/${event.id}/register`);
      }
    },
    onSuccess: () => {
      setIsRegistered(!isRegistered);
      queryClient.invalidateQueries({ queryKey: ["/api/user/events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/events/upcoming"] });
      
      toast({
        title: isRegistered ? "Unregistered" : "Registered",
        description: isRegistered 
          ? "You have been unregistered from this event." 
          : "You have been registered for this event.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      toast({
        title: "Error",
        description: "Failed to update registration. Please try again.",
        variant: "destructive",
      });
    },
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric", 
      year: "numeric" 
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", { 
      hour: "numeric", 
      minute: "2-digit", 
      hour12: true 
    });
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case "festival":
        return "🎊";
      case "aarti":
        return "🪔";
      case "ritual":
        return "🕉️";
      default:
        return "🎪";
    }
  };

  return (
    <Card className="rounded-xl border border-border temple-shadow p-4">
      <div className="flex items-center space-x-3">
        <div className="bg-primary/10 p-3 rounded-lg">
          <span className="text-xl">{getCategoryIcon(event.category)}</span>
        </div>
        
        <div className="flex-1">
          <h4 className="font-semibold text-foreground" data-testid={`text-event-title-${event.id}`}>
            {event.title}
          </h4>
          {event.titleHindi && (
            <p className="text-sm text-muted-foreground mb-1 font-devanagari">
              {event.titleHindi}
            </p>
          )}
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(event.startTime)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{formatTime(event.startTime)} - {formatTime(event.endTime)}</span>
            </div>
          </div>
          {event.currentAttendees !== undefined && (
            <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
              <Users className="w-3 h-3" />
              <span>{event.currentAttendees}/{event.maxAttendees || "∞"} attending</span>
            </div>
          )}
        </div>
        
        {isLive && (
          <Button 
            className="bg-accent text-accent-foreground"
            data-testid={`button-join-live-${event.id}`}
          >
            Join Live
          </Button>
        )}
        
        {showRegister && (
          <Button
            variant={isRegistered ? "outline" : "default"}
            size="sm"
            onClick={() => registerMutation.mutate()}
            disabled={registerMutation.isPending}
            data-testid={`button-register-${event.id}`}
          >
            {registerMutation.isPending 
              ? "..." 
              : isRegistered 
                ? "Registered" 
                : "Remind Me"}
          </Button>
        )}
      </div>
    </Card>
  );
}
