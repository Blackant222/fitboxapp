
'use client';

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
import { useData } from "@/hooks/use-data";
import { useMemo } from "react";

const chartConfig = {
  volume: {
    label: "حجم تمرین (kg)",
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
  const { user, workouts } = useData();

  const workoutProgress = useMemo(() => {
    const monthNames = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
    const monthlyData: Record<string, number> = {};

    workouts.forEach(workout => {
        const date = new Date(workout.date);
        const monthName = monthNames[date.getMonth()];
        if (!monthlyData[monthName]) {
            monthlyData[monthName] = 0;
        }

        const parts = workout.details.split(',');
        const weightPart = parts.find(p => p.includes('kg'));
        if (weightPart) {
            const weight = parseFloat(weightPart.replace('kg', '').trim());
            const setsReps = parts[0].split('x');
            const sets = parseInt(setsReps[0].trim());
            const reps = parseInt(setsReps[1].trim());
            monthlyData[monthName] += (sets * reps * weight);
        }
    });

    return monthNames.map(month => ({
        date: month,
        volume: monthlyData[month] || 0,
    }));

  }, [workouts]);


  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={cardVariants} custom={0}>
        <Card className="glassmorphic">
          <CardHeader>
            <CardTitle className="text-primary text-opacity-90">تمرینات شما</CardTitle>
            <CardDescription>{user.name}، آماده یه تمرین قدرتی جدید هستی؟</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full glassmorphic">
              <Link href="/workouts/new">ثبت تمرین جدید</Link>
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      <div className="space-y-4">
        <motion.div initial="hidden" animate="visible" variants={cardVariants} custom={1}>
            <Card className="glassmorphic border-l-4 border-primary rounded-xl">
              <CardHeader>
                <CardTitle>تمرینات اخیر</CardTitle>
              </CardHeader>
              <CardContent>
                 <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="recent-workouts">
                        <AccordionTrigger>نمایش تمرینات</AccordionTrigger>
                        <AccordionContent>
                          {workouts.length > 0 ? workouts.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(workout => (
                            <Link href={`/workouts/${workout.id}`} key={workout.id} className="block my-2">
                                <Card className="glassmorphic hover:bg-primary/10 transition-colors duration-300">
                                <CardContent className="p-4 flex items-center gap-4">
                                    <Image src={workout.image} alt={workout.name} width={50} height={50} className="rounded-lg"/>
                                    <div>
                                        <p className="font-bold">{workout.name}</p>
                                        <p className="text-sm text-muted-foreground">{new Date(workout.date).toLocaleDateString('fa-IR')} - {workout.details}</p>
                                    </div>
                                </CardContent>
                                </Card>
                            </Link>
                            )) : <p className="text-muted-foreground text-center py-4">هنوز تمرینی ثبت نشده است.</p>}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={cardVariants} custom={2}>
            <Card className="glassmorphic border-l-4 border-accent rounded-xl">
              <CardHeader>
                <CardTitle>پیشرفت حجم کل</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[200px] w-full">
                  <BarChart accessibilityLayer data={workoutProgress}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tick={{ fontSize: 10 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10 }}/>
                    <ChartTooltip cursor={false} content={<ChartTooltipContent className="glassmorphic" />} />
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
            <Card className="glassmorphic border-l-4 border-secondary rounded-xl">
              <CardHeader>
                <CardTitle>تمرینات پشت میز</CardTitle>
                <CardDescription>تمرینات کوتاه ۱-۵ دقیقه‌ای برای رفع خستگی.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full glassmorphic">
                    <Link href="/office-workout">شروع تمرین</Link>
                </Button>
              </CardContent>
            </Card>
        </motion.div>
      </div>
      
       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                <Button asChild variant="secondary" className="snap-center flex-shrink-0 glassmorphic">
                     <Link href="/workouts/new" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <Dumbbell className='h-6 w-6'/>
                        <span className="text-xs mt-1">تمرین جدید</span>
                    </Link>
                </Button>
                <Button asChild variant="secondary" className="snap-center flex-shrink-0 glassmorphic">
                     <Link href="/workouts/history" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <History className='h-6 w-6'/>
                        <span className="text-xs mt-1">تاریخچه</span>
                    </Link>
                </Button>
                 <Button asChild variant="secondary" className="snap-center flex-shrink-0 glassmorphic">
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
