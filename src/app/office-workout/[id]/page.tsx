"use client";

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RefreshCw } from 'lucide-react';
import Image from 'next/image';

const routineData = {
    id: 'neck-stretch',
    name: "کشش گردن",
    duration: 120, // 2 minutes in seconds
    exercises: [
        { name: "کشش به چپ", duration: 30, image: "https://picsum.photos/seed/neck1/400/400" },
        { name: "کشش به راست", duration: 30, image: "https://picsum.photos/seed/neck2/400/400" },
        { name: "کشش به جلو", duration: 30, image: "https://picsum.photos/seed/neck3/400/400" },
        { name: "چرخش آرام", duration: 30, image: "https://picsum.photos/seed/neck4/400/400" },
    ]
}

export default function OfficeWorkoutDetailPage({ params }: { params: { id: string } }) {
    const [timeLeft, setTimeLeft] = useState(routineData.duration);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft]);

    const currentExercise = useMemo(() => {
        const elapsedTime = routineData.duration - timeLeft;
        let cumulativeDuration = 0;
        for (const exercise of routineData.exercises) {
            cumulativeDuration += exercise.duration;
            if (elapsedTime < cumulativeDuration) {
                return exercise;
            }
        }
        return routineData.exercises[routineData.exercises.length - 1];
    }, [timeLeft]);

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${minutes}:${secs}`;
    }

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(routineData.duration);
    }
    
    const progressPercentage = ((routineData.duration - timeLeft) / routineData.duration) * 100;

  return (
    <div className="space-y-8">
        <Card className="shadow-soft">
            <CardHeader>
                <CardTitle>{routineData.name}</CardTitle>
                <CardDescription>
                    {currentExercise.name}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-8">
                <div className="relative h-64 w-64">
                    <div className="absolute inset-0 rounded-full border-[10px] border-secondary shadow-soft-inset"></div>
                    <div 
                        className="absolute inset-0 rounded-full transition-all duration-1000 ease-linear"
                        style={{
                            background: `conic-gradient(hsl(var(--primary)) ${progressPercentage}%, transparent 0)`,
                        }}
                    ></div>
                    <div className="absolute inset-[10px] rounded-full overflow-hidden">
                         <Image src={currentExercise.image} alt={currentExercise.name} fill className="object-cover" />
                    </div>
                     <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-full">
                        <span className="text-5xl font-bold font-mono text-white" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>{formatTime(timeLeft)}</span>
                    </div>
                </div>
                 <div className="flex gap-4">
                    <Button size="lg" onClick={toggleTimer} className="bg-accent text-accent-foreground hover:bg-accent/90 w-32">
                        {isActive ? <Pause className="ml-2 h-5 w-5" /> : <Play className="ml-2 h-5 w-5" />}
                        {isActive ? "توقف" : "شروع"}
                    </Button>
                    <Button size="lg" variant="outline" onClick={resetTimer}>
                        <RefreshCw className="ml-2 h-5 w-5" />
                        بازنشانی
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
