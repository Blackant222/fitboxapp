"use client";

import { useState, useEffect } from "react";
import { Play, Pause, SkipForward } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const workouts = [
  { name: "Neck Stretch", duration: 30, description: "Gently tilt your head from side to side." },
  { name: "Shoulder Rolls", duration: 30, description: "Roll your shoulders backwards and forwards." },
  { name: "Wrist Stretch", duration: 30, description: "Extend one arm and gently pull back the fingers." },
  { name: "Torso Twist", duration: 45, description: "Twist your upper body from side to side while seated." },
  { name: "Seated March", duration: 60, description: "Lift your knees up one by one, like marching in place." },
];

export default function OfficeWorkoutPage() {
  const [currentWorkoutIndex, setCurrentWorkoutIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(workouts[0].duration);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      handleNext();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const handleNext = () => {
    setIsActive(false);
    const nextIndex = (currentWorkoutIndex + 1) % workouts.length;
    setCurrentWorkoutIndex(nextIndex);
    setTimeLeft(workouts[nextIndex].duration);
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const currentWorkout = workouts[currentWorkoutIndex];
  const progress = (currentWorkout.duration - timeLeft) / currentWorkout.duration * 100;

  return (
    <div className="flex justify-center items-start h-full pt-8">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Office Workout</CardTitle>
           <p className="text-muted-foreground">Quick exercises for your workday</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold text-primary">{currentWorkout.name}</h2>
            <p className="text-muted-foreground">{currentWorkout.description}</p>
          </div>
          <div className="relative h-48 w-48 mx-auto flex items-center justify-center">
             <svg className="absolute inset-0" viewBox="0 0 100 100">
                <circle className="stroke-current text-gray-200 dark:text-gray-700" strokeWidth="5" cx="50" cy="50" r="45" fill="transparent" />
                <circle
                    className="stroke-current text-primary transition-all duration-1000 ease-linear"
                    strokeWidth="5"
                    strokeLinecap="round"
                    cx="50" cy="50" r="45"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 45}
                    strokeDashoffset={2 * Math.PI * 45 * (1 - progress / 100)}
                    transform="rotate(-90 50 50)"
                />
            </svg>
            <span className="text-5xl font-bold font-mono">{timeLeft}</span>
          </div>
          <div className="space-y-4">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-center gap-4">
              <Button onClick={toggleTimer} size="lg" className="rounded-full w-20 h-20">
                {isActive ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
              </Button>
              <Button onClick={handleNext} variant="outline" size="lg" className="rounded-full w-20 h-20">
                <SkipForward className="h-8 w-8" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
