"use client";

import { useState, useEffect } from "react";
import { Play, StopCircle, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { useData } from "@/hooks/use-data";
import { useToast } from "@/hooks/use-toast";

type FastingState = "idle" | "fasting" | "eating";

export default function FastingTrackerPage() {
  const { user, fastingState, setFastingState, fastingStartTime, setFastingStartTime, addFastingLog } = useData();
  const [elapsedTime, setElapsedTime] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (fastingState === "fasting" && fastingStartTime) {
      // Recalculate elapsed time on load
      setElapsedTime(Date.now() - fastingStartTime);
      timer = setInterval(() => {
        setElapsedTime(Date.now() - fastingStartTime);
      }, 1000);
    } else {
        setElapsedTime(0);
    }
    return () => clearInterval(timer);
  }, [fastingState, fastingStartTime]);

  const formatTime = (ms: number) => {
    if (ms < 0) ms = 0;
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const startFast = () => {
    const now = Date.now();
    setFastingStartTime(now);
    setFastingState("fasting");
    toast({ title: 'روزه شروع شد!', description: 'پنجره روزه‌داری شما آغاز شد.' });
  };

  const endFast = () => {
    setFastingState("eating");
    if(fastingStartTime) {
        addFastingLog({
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            duration: formatTime(elapsedTime),
            schedule: '16:8' // This should be dynamic based on user settings
        });
    }
    toast({ title: 'روزه تمام شد!', description: 'نوش جان! پنجره خوردن شما شروع شد.' });
  };
  
  const resetTracker = () => {
    setFastingState("idle");
    setFastingStartTime(null);
    setElapsedTime(0);
  };

  const clockImage = PlaceHolderImages.find(img => img.id === "fastingClock")!;

  const getStatusInfo = () => {
    switch(fastingState) {
        case 'fasting':
            return { title: "در حال روزه‌داری", description: "بدن شما در حالت ترمیمی قرار دارد." };
        case 'eating':
            return { title: "پنجره خوردن", description: "زمان سوخت‌گیری بدن." };
        default:
            return { title: "آماده برای روزه‌داری؟", description: "برای شروع روزه، تایمر را بزنید." };
    }
  }

  const statusInfo = getStatusInfo();
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">رهگیر روزه‌داری متناوب</h1>
        <p className="text-muted-foreground">
          پنجره‌های خوردن و روزه‌داری خود را با یک تایمر ساده نظارت کنید.
        </p>
      </div>
      <Card className="max-w-2xl mx-auto glassmorphic">
        <CardHeader className="text-center">
            <CardTitle className="text-2xl">{statusInfo.title}</CardTitle>
            <p className="text-muted-foreground">{statusInfo.description}</p>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
            <div className="relative h-64 w-64">
                <Image src={clockImage.imageUrl} alt={clockImage.description} fill className="object-cover rounded-full shadow-soft" data-ai-hint={clockImage.imageHint}/>
                <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-sm rounded-full shadow-soft-inset">
                    <span className="text-5xl font-bold font-mono text-foreground">{formatTime(elapsedTime)}</span>
                </div>
            </div>
            <div className="flex gap-4">
                {fastingState !== 'fasting' && (
                    <Button size="lg" onClick={startFast} className="glassmorphic">
                        <Play className="ml-2 h-5 w-5" /> شروع روزه
                    </Button>
                )}
                 {fastingState === 'fasting' && (
                    <Button size="lg" variant="destructive" onClick={endFast} className="glassmorphic">
                        <StopCircle className="ml-2 h-5 w-5" /> پایان روزه
                    </Button>
                )}
                <Button size="lg" variant="outline" onClick={resetTracker} disabled={fastingState === 'idle'} className="glassmorphic">
                    <RefreshCw className="ml-2 h-5 w-5" /> بازنشانی
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
