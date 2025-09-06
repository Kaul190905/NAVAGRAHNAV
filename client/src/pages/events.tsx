import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import BottomNav from "@/components/bottom-nav";
import EventCard from "@/components/event-card";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Events() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const { data: upcomingEvents, isLoading: upcomingLoading } = useQuery({
    queryKey: ["/api/events/upcoming"],
  });

  const { data: ongoingEvents, isLoading: ongoingLoading } = useQuery({
    queryKey: ["/api/events/ongoing"],
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" className="flex items-center space-x-2" data-testid="button-back">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium">Back</span>
          </Button>
        </Link>
        
        <h1 className="text-xl font-semibold text-foreground">Events & Rituals</h1>
        <div className="w-16"></div> {/* Spacer */}
      </header>

      {/* Content */}
      <div className="p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming" data-testid="tab-upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="ongoing" data-testid="tab-ongoing">Ongoing</TabsTrigger>
            <TabsTrigger value="ended" data-testid="tab-ended">Ended</TabsTrigger>
          </TabsList>
          
          <TabsContent value="upcoming" className="space-y-4 mt-6">
            {upcomingLoading ? (
              <>
                <Skeleton className="h-24 w-full rounded-xl" />
                <Skeleton className="h-24 w-full rounded-xl" />
                <Skeleton className="h-24 w-full rounded-xl" />
              </>
            ) : upcomingEvents?.length > 0 ? (
              upcomingEvents.map((event: any) => (
                <EventCard key={event.id} event={event} showRegister={true} />
              ))
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">📅</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No Upcoming Events</h3>
                <p className="text-muted-foreground">Check back later for new events and rituals.</p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="ongoing" className="space-y-4 mt-6">
            {ongoingLoading ? (
              <>
                <Skeleton className="h-24 w-full rounded-xl" />
                <Skeleton className="h-24 w-full rounded-xl" />
              </>
            ) : ongoingEvents?.length > 0 ? (
              ongoingEvents.map((event: any) => (
                <EventCard key={event.id} event={event} showRegister={false} isLive={true} />
              ))
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🔴</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No Live Events</h3>
                <p className="text-muted-foreground">No events are currently taking place.</p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="ended" className="space-y-4 mt-6">
            <div className="text-center py-8">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Past Events</h3>
              <p className="text-muted-foreground">View your attended events and memories.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}
