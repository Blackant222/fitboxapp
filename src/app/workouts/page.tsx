"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import Link from "next/link";
import { Dumbbell } from "lucide-react";

const mockRecentWorkouts = [
  { id: '1', name: "پرس سینه", date: "۱۴۰۳/۰۴/۲۲", details: "3x10, 80kg" },
  { id: '2', name: "اسکوات", date: "۱۴۰۳/۰۴/۲۰", details: "4x8, 100kg" },
];

const mockProgress = [
  { date: "فروردین", volume: 2000 },
  { date: "اردیبهشت", volume: 2200 },
  { date: "خرداد", volume: 2500 },
  { date: "تیر", volume: 2400 },
  { date: "مرداد", volume: 2800 },
  { date: "شهریور", volume: 3000 },
];

const chartConfig = {
  volume: {
    label: "حجم تمرین",
    color: "hsl(var(--primary))",
  },
};

export default function StrengthTrainingPage() {
  return (
    <div className="space-y-6">
      <Card className="bg-card/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-primary">تمرینات قدرتی</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full">
            <Link href="/workouts/new">ثبت تمرین جدید</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="bg-card/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>تمرینات اخیر</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockRecentWorkouts.map(workout => (
              <Link href={`/workouts/${workout.id}`} key={workout.id}>
                <Card className="bg-card/80 border border-border/50 hover:bg-secondary/30">
                  <CardContent className="p-4">
                    <p className="font-bold">{workout.name}</p>
                    <p className="text-sm text-muted-foreground">{workout.date} - {workout.details}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>پیشرفت حجم کل</CardTitle>
             <Button variant="link" asChild className="p-0 h-auto text-secondary text-sm">
                <Link href="/workouts/history">مشاهده تاریخچه</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <BarChart accessibilityLayer data={mockProgress}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <Bar dataKey="volume" fill="var(--color-primary)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>تمرینات پشت میز</CardTitle>
            <CardDescription>تمرینات کوتاه ۱-۵ دقیقه‌ای برای رفع خستگی در محیط کار.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
                <Link href="/office-workout">شروع</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      
       <div className="space-y-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="grid grid-cols-1 gap-4">
                <Button asChild variant="outline">
                    <Link href="/workouts/new">تمرین جدید</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/workouts/history">تاریخچه تمرینات</Link>
                </Button>
                 <Button asChild variant="outline">
                    <Link href="/office-workout">تمرینات پشت میز</Link>
                </Button>
            </div>
       </div>

    </div>
  );
}
