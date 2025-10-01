"use client";

import { useState, useEffect } from "react";
import { Play, StopCircle, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import Image from "next/image";

type FastingState = "idle" | "fasting" | "eating";

export default function FastingTrackerPage() {
  const [fastingState, setFastingState] = useState<FastingState>("idle");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (fastingState === "fasting" && startTime) {
      timer = setInterval(() => {
        setElapsedTime(Date.now() - startTime);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [fastingState, startTime]);

  const startFast = () => {
    setFastingState("fasting");
    setStartTime(Date.now());
    setElapsedTime(0);
  };

  const endFast = () => {
    setFastingState("eating");
  };
  
  const resetTracker = () => {
    setFastingState("idle");
    setStartTime(null);
    setElapsedTime(0);
  };

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const clockImage = PlaceHolderImages.find(img => img.id === "fastingClock")!;

  const getStatusInfo = () => {
    switch(fastingState) {
        case 'fasting':
            return { title: "You are Fasting", description: "Your body is in a restorative state." };
        case 'eating':
            return { title: "Eating Window", description: "Time to refuel your body." };
        default:
            return { title: "Ready to Fast?", description: "Start the timer to begin your fast." };
    }
  }

  const statusInfo = getStatusInfo();
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Intermittent Fasting Tracker</h1>
        <p className="text-muted-foreground">
          Monitor your eating and fasting windows with a simple timer.
        </p>
      </div>
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
            <CardTitle className="text-2xl">{statusInfo.title}</CardTitle>
            <p className="text-muted-foreground">{statusInfo.description}</p>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
            <div className="relative h-64 w-64">
                <Image src={clockImage.imageUrl} alt={clockImage.description} fill className="object-cover rounded-full" data-ai-hint={clockImage.imageHint}/>
                <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-full">
                    <span className="text-5xl font-bold font-mono text-foreground">{formatTime(elapsedTime)}</span>
                </div>
            </div>
            <div className="flex gap-4">
                {fastingState !== 'fasting' && (
                    <Button size="lg" onClick={startFast}>
                        <Play className="mr-2 h-5 w-5" /> Start Fast
                    </Button>
                )}
                 {fastingState === 'fasting' && (
                    <Button size="lg" variant="destructive" onClick={endFast}>
                        <StopCircle className="mr-2 h-5 w-5" /> End Fast
                    </Button>
                )}
                <Button size="lg" variant="outline" onClick={resetTracker} disabled={fastingState === 'idle'}>
                    <RefreshCw className="mr-2 h-5 w-5" /> Reset
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
