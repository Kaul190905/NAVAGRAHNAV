import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Headphones, Play, Pause } from "lucide-react";

interface AudioPlayerProps {
  story: {
    id: string;
    title: string;
    audioUrlEn?: string;
    audioUrlHi?: string;
    audioUrlMr?: string;
    duration?: number;
  };
  language: "en" | "hi" | "mr";
  onLanguageChange: (lang: "en" | "hi" | "mr") => void;
}

export default function AudioPlayer({ story, language, onLanguageChange }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(story.duration || 615); // 10:15 in seconds
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const getAudioUrl = () => {
    switch (language) {
      case "hi":
        return story.audioUrlHi;
      case "mr":
        return story.audioUrlMr;
      default:
        return story.audioUrlEn;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const getLanguageLabel = (lang: "en" | "hi" | "mr") => {
    switch (lang) {
      case "hi":
        return "हिंदी";
      case "mr":
        return "मराठी";
      default:
        return "English";
    }
  };

  useEffect(() => {
    // Simulate audio progress for demo
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isPlaying, duration]);

  return (
    <Card className="border border-border rounded-xl p-4 mb-6">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          <Headphones className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Audio Narration</h3>
          <p className="text-sm text-muted-foreground">Available in Hindi, English, Marathi</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button 
          size="icon"
          className="bg-primary text-primary-foreground rounded-full"
          onClick={togglePlayPause}
          data-testid="button-play-pause"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        
        <div className="flex-1">
          <div className="bg-muted h-2 rounded-full">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-1000" 
              style={{ width: `${(currentTime / duration) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>
      
      <div className="flex items-center space-x-4 mt-3">
        {(["en", "hi", "mr"] as const).map((lang) => (
          <Button
            key={lang}
            variant="ghost"
            size="sm"
            className={language === lang ? "text-primary font-medium" : "text-muted-foreground"}
            onClick={() => onLanguageChange(lang)}
            data-testid={`button-language-${lang}`}
          >
            {getLanguageLabel(lang)}
          </Button>
        ))}
      </div>

      {/* Hidden audio element for actual playback when audio URLs are available */}
      {getAudioUrl() && (
        <audio
          ref={audioRef}
          src={getAudioUrl()}
          onLoadedMetadata={() => {
            if (audioRef.current) {
              setDuration(audioRef.current.duration);
            }
          }}
          onTimeUpdate={() => {
            if (audioRef.current) {
              setCurrentTime(audioRef.current.currentTime);
            }
          }}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
        />
      )}
    </Card>
  );
}
