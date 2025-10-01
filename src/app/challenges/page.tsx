"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const challenges = {
  plank: {
    name: "چالش پلانک",
    description: "قدرت مرکز بدن خود را با پلانک روزانه افزایش دهید و هر روز مدت زمان را بیشتر کنید.",
    days: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, task: `${(i + 1) * 5 + 15} ثانیه` })),
  },
  squat: {
    name: "چالش اسکات",
    description: "پاها و عضلات سرینی خود را تقویت کنید. هر روز تکرارهای بیشتر!",
    days: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, task: `${i * 5 + 50} تکرار` })),
  },
  pushup: {
    name: "چالش شنا",
    description: "قدرت بالاتنه خود را با این برنامه پیشرونده شنا بهبود بخشید.",
    days: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, task: `${Math.floor(i / 2) * 2 + 10} تکرار` })),
  },
};

type ChallengeKey = keyof typeof challenges;

export default function FitnessChallengesPage() {
  const [completedDays, setCompletedDays] = useState<{ [key: string]: number[] }>({
    plank: [],
    squat: [],
    pushup: [],
  });

  const toggleDay = (challenge: ChallengeKey, day: number) => {
    setCompletedDays((prev) => {
      const currentChallengeDays = prev[challenge] || [];
      const updatedDays = currentChallengeDays.includes(day)
        ? currentChallengeDays.filter((d) => d !== day)
        : [...currentChallengeDays, day];
      return { ...prev, [challenge]: updatedDays };
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">چالش‌های ۳۰ روزه فیتنس</h1>
        <p className="text-muted-foreground">
          به یک چالش متعهد شوید و یک عادت سالم جدید بسازید.
        </p>
      </div>

      <Tabs defaultValue="plank" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="plank">پلانک</TabsTrigger>
          <TabsTrigger value="squat">اسکات</TabsTrigger>
          <TabsTrigger value="pushup">شنا</TabsTrigger>
        </TabsList>
        {(Object.keys(challenges) as ChallengeKey[]).map((key) => {
          const challenge = challenges[key];
          const progress = (completedDays[key].length / 30) * 100;
          return (
            <TabsContent value={key} key={key}>
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>{challenge.name}</CardTitle>
                  <CardDescription>{challenge.description}</CardDescription>
                   <div className="pt-2">
                        <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary shadow-soft-inset">
                            <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }}/>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 text-left">{Math.round(progress)}% تکمیل شده</p>
                    </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 md:grid-cols-7 lg:grid-cols-10 gap-2">
                    {challenge.days.map(({ day, task }) => {
                      const isCompleted = completedDays[key].includes(day);
                      return (
                        <div
                          key={day}
                          onClick={() => toggleDay(key, day)}
                          className={cn(
                            "flex flex-col items-center justify-center p-2 border rounded-lg cursor-pointer transition-colors aspect-square text-center shadow-soft",
                            isCompleted
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-accent hover:text-accent-foreground"
                          )}
                        >
                          <span className="font-bold text-xl mb-1">{isCompleted ? <CheckCircle2 className="mx-auto" /> : day}</span>
                          <span className="text-xs font-medium leading-tight">{task}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
