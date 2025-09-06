import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import BottomNav from "@/components/bottom-nav";
import AudioPlayer from "@/components/audio-player";
import { Link } from "wouter";
import { ArrowLeft, BookOpen, Mountain, ChevronRight } from "lucide-react";

export default function Stories() {
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<"en" | "hi" | "mr">("en");

  const { data: temples, isLoading: templesLoading } = useQuery({
    queryKey: ["/api/temples"],
  });

  const { data: stories, isLoading: storiesLoading } = useQuery({
    queryKey: ["/api/temples", temples?.[0]?.id, "stories"],
    enabled: !!temples?.[0]?.id,
  });

  const currentStory = selectedStory || stories?.[0];

  if (storiesLoading) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <div className="p-4">
          <Skeleton className="h-48 w-full rounded-xl mb-4" />
          <Skeleton className="h-4 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2 mb-4" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Story Header */}
      <header className="relative h-48 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=390&h=192" 
          alt="Ancient temple carvings" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        <Link href="/">
          <Button size="icon" className="absolute top-4 left-4 bg-black/30 backdrop-blur-sm text-white" data-testid="button-back">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h1 className="text-xl font-bold mb-1">
            {currentStory?.title || "Legend of Mahakaleshwar"}
          </h1>
          <p className="text-sm opacity-90 font-devanagari">
            {currentStory?.titleHindi || "महाकालेश्वर की कथा"}
          </p>
        </div>
      </header>

      {/* Story Content */}
      <div className="p-4">
        {/* Audio Player */}
        {currentStory && (
          <AudioPlayer
            story={currentStory}
            language={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
        )}

        {/* Story Timeline */}
        <div className="space-y-6 mt-6">
          <div className="flex space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <div className="w-px h-20 bg-border"></div>
            </div>
            <div className="flex-1 -mt-1">
              <h3 className="font-semibold text-foreground mb-2">Ancient Origins</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The Mahakaleshwar Temple dates back to ancient times and is mentioned in various Puranas. 
                It is believed to be one of the twelve Jyotirlingas, where Lord Shiva manifested as a column of light.
              </p>
              <p className="text-sm text-muted-foreground mt-2 font-devanagari">
                महाकालेश्वर मंदिर प्राचीन काल से अस्तित्व में है और विभिन्न पुराणों में इसका उल्लेख मिलता है।
              </p>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <div className="w-px h-20 bg-border"></div>
            </div>
            <div className="flex-1 -mt-1">
              <h3 className="font-semibold text-foreground mb-2">The Bhasma Aarti</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The unique Bhasma Aarti is performed daily at dawn, where the deity is adorned with sacred ash 
                from cremated bodies, making it the only temple where such a ritual is conducted.
              </p>
              <Link href="/ar">
                <Button variant="link" className="text-primary text-sm font-medium mt-2 p-0" data-testid="button-ar-recreation">
                  Watch AR Recreation
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
            </div>
            <div className="flex-1 -mt-1">
              <h3 className="font-semibold text-foreground mb-2">Modern Significance</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Today, millions of devotees visit the temple annually, especially during Sawan month and Mahashivratri. 
                The temple complex has been renovated while maintaining its spiritual essence.
              </p>
            </div>
          </div>
        </div>

        {/* Related Stories */}
        <section className="mt-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">Related Stories</h3>
          
          <div className="space-y-3">
            <Card className="border border-border rounded-xl p-4 flex items-center space-x-3">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">The Twelve Jyotirlingas</h4>
                <p className="text-sm text-muted-foreground">Learn about all twelve sacred shrines</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Card>
            
            <Card className="border border-border rounded-xl p-4 flex items-center space-x-3">
              <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Mountain className="w-6 h-6 text-secondary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">Ujjain's Sacred Geography</h4>
                <p className="text-sm text-muted-foreground">The spiritual significance of this holy city</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Card>
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
