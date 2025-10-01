// src/app/workouts/page.tsx
"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import Link from "next/link";
import { Dumbbell, History, Briefcase } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import { motion } from 'framer-motion';

const mockRecentWorkouts = [
  { id: '1', name: "پرس سینه", date: "۱۴۰۳/۰۴/۲۲", details: "3x10, 80kg", image: "https://picsum.photos/seed/benchpress/100/100" },
  { id: '2', name: "اسکوات", date: "۱۴۰۳/۰۴/۲۰", details: "4x8, 100kg", image: "https://picsum.photos/seed/squat/100/100" },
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
    color: "hsl(var(--secondary))",
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring", stiffness: 120, damping: 20,
      delay: i * 0.1,
    },
  }),
};


export default function StrengthTrainingPage() {
  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={cardVariants} custom={0}>
        <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle className="text-primary text-opacity-90">تمرینات شما</CardTitle>
            <CardDescription>علی، آماده یه تمرین قدرتی جدید هستی؟</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/workouts/new">ثبت تمرین جدید</Link>
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      <div className="space-y-4">
        <motion.div initial="hidden" animate="visible" variants={cardVariants} custom={1}>
            <Card className="bg-glass/80 backdrop-blur-2xl border-l-4 border-primary rounded-xl shadow-glass">
              <CardHeader>
                <CardTitle>تمرینات اخیر</CardTitle>
              </CardHeader>
              <CardContent>
                 <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="recent-workouts">
                        <AccordionTrigger>نمایش تمرینات</AccordionTrigger>
                        <AccordionContent>
                            {mockRecentWorkouts.map(workout => (
                            <Link href={`/workouts/${workout.id}`} key={workout.id} className="block my-2">
                                <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass hover:bg-white/20 transition-colors duration-300">
                                <CardContent className="p-4 flex items-center gap-4">
                                    <Image src={workout.image} alt={workout.name} width={50} height={50} className="rounded-lg"/>
                                    <div>
                                        <p className="font-bold">{workout.name}</p>
                                        <p className="text-sm text-muted-foreground">{workout.date} - {workout.details}</p>
                                    </div>
                                </CardContent>
                                </Card>
                            </Link>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={cardVariants} custom={2}>
            <Card className="bg-glass/80 backdrop-blur-2xl border-l-4 border-accent rounded-xl shadow-glass">
              <CardHeader>
                <CardTitle>پیشرفت حجم کل</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[200px] w-full">
                  <BarChart accessibilityLayer data={mockProgress}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent className="bg-glass backdrop-blur-lg" />} />
                    <Bar dataKey="volume" fill="var(--color-volume)" radius={8} />
                  </BarChart>
                </ChartContainer>
                <Button variant="link" asChild className="p-0 h-auto text-secondary text-sm mt-2">
                    <Link href="/workouts/history">مشاهده تاریخچه کامل</Link>
                </Button>
              </CardContent>
            </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={cardVariants} custom={3}>
            <Card className="bg-glass/80 backdrop-blur-2xl border-l-4 border-secondary rounded-xl shadow-glass">
              <CardHeader>
                <CardTitle>تمرینات پشت میز</CardTitle>
                <CardDescription>تمرینات کوتاه ۱-۵ دقیقه‌ای برای رفع خستگی.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                    <Link href="/office-workout">شروع تمرین</Link>
                </Button>
              </CardContent>
            </Card>
        </motion.div>
      </div>
      
       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
                <Button asChild variant="secondary" className="snap-center flex-shrink-0">
                     <Link href="/workouts/new" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <Dumbbell className='h-6 w-6'/>
                        <span className="text-xs mt-1">تمرین جدید</span>
                    </Link>
                </Button>
                <Button asChild variant="secondary" className="snap-center flex-shrink-0">
                     <Link href="/workouts/history" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <History className='h-6 w-6'/>
                        <span className="text-xs mt-1">تاریخچه</span>
                    </Link>
                </Button>
                 <Button asChild variant="secondary" className="snap-center flex-shrink-0">
                     <Link href="/office-workout" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <Briefcase className='h-6 w-6'/>
                        <span className="text-xs mt-1">پشت میز</span>
                    </Link>
                </Button>
            </div>
       </div>

    </div>
  );
}
