
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Camera, ChefHat, Timer, ScanLine, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { motion } from 'framer-motion';
import { useData } from '@/hooks/use-data';
import { useEffect, useState } from 'react';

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

export default function NutritionPage() {
  const { user, meals, fastingState, fastingStartTime, recipes } = useData();
  const [fastingTimeLeft, setFastingTimeLeft] = useState('۰۰:۰۰:۰۰');

  const consumedCalories = meals
    .filter(meal => new Date(meal.date).toDateString() === new Date().toDateString())
    .reduce((total, meal) => total + meal.calories, 0);
  
  const calorieGoal = user.calorieGoal || 2000;
  const calorieProgress = calorieGoal > 0 ? (consumedCalories / calorieGoal) * 100 : 0;
  
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (fastingState === 'fasting' && fastingStartTime) {
      const FAST_DURATION = 16 * 60 * 60 * 1000; // Assuming 16h for display
      const updateTimer = () => {
        const endTime = fastingStartTime + FAST_DURATION;
        const remaining = endTime - Date.now();
        if (remaining > 0) {
          const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24).toString().padStart(2, '0');
          const minutes = Math.floor((remaining / 1000 / 60) % 60).toString().padStart(2, '0');
          const seconds = Math.floor((remaining / 1000) % 60).toString().padStart(2, '0');
          setFastingTimeLeft(`${hours}:${minutes}:${seconds}`);
        } else {
          setFastingTimeLeft('۰۰:۰۰:۰۰');
          setFastingState('eating');
        }
      };
      updateTimer();
      interval = setInterval(updateTimer, 1000);
    } else {
      setFastingTimeLeft('۰۰:۰۰:۰۰');
    }
    return () => clearInterval(interval);
  }, [fastingState, fastingStartTime]);

  const latestRecipe = recipes[recipes.length - 1];
  const lastScan = meals.find(m => m.photoUrl?.startsWith('data:image'));

  const nutritionFeatures = [
    {
      href: '/meal-planner',
      title: 'برنامه‌ریز غذا',
      description: latestRecipe ? `آخرین دستور: ${latestRecipe.name}` : 'دستورپخت‌های خود را مدیریت کنید',
      icon: ChefHat
    },
    {
      href: '/fasting',
      title: 'ردیاب روزه',
      description: fastingState === 'fasting' ? `ناشتا: ${fastingTimeLeft} باقی‌مانده` : 'برای شروع تایمر را بزنید',
      icon: Timer
    },
    {
      href: '/scanner',
      title: 'اسکنر محصول',
      description: lastScan ? `آخرین اسکن: ${lastScan.calories} کالری` : 'اطلاعات محصولات را اسکن کنید',
      icon: ScanLine
    },
  ];

  return (
    <div className="space-y-6">
       <motion.div
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        custom={0}
       >
        <Card className="glassmorphic">
          <CardHeader>
            <div className='flex justify-between items-center'>
              <div>
                  <CardTitle className="text-primary text-opacity-90">تغذیه شما</CardTitle>
                  <CardDescription>{user.name}، امروز چطور به هدفت نزدیک می‌شی؟</CardDescription>
              </div>
              <Avatar className="h-12 w-12 border-2 border-primary/50">
                <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                <AvatarFallback>{user.name?.[0]}</AvatarFallback>
              </Avatar>
            </div>
          </CardHeader>
        </Card>
      </motion.div>
      
      <div className="space-y-4">
        <Link href="/calorie-tracker/history">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={cardVariants}
                custom={1}
                className="glassmorphic border-l-4 border-primary rounded-xl p-4 flex items-center justify-between"
            >
                <div className='space-y-2'>
                    <CardTitle className='text-lg'>شمارنده کالری</CardTitle>
                    <p className='text-2xl font-bold text-accent'>{consumedCalories}<span className='text-sm text-muted-foreground'>/{calorieGoal} kcal</span></p>
                </div>
                 <div className="relative h-20 w-20">
                    <svg className="h-full w-full" viewBox="0 0 36 36">
                        <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        className="stroke-current text-muted/30"
                        strokeWidth="3"
                        />
                        <motion.path
                        className="stroke-current text-accent"
                        strokeWidth="3"
                        strokeDasharray={`${calorieProgress}, 100`}
                        strokeLinecap="round"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        initial={{ strokeDasharray: "0, 100" }}
                        animate={{ strokeDasharray: `${calorieProgress}, 100` }}
                        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                        />
                    </svg>
                 </div>
            </motion.div>
        </Link>
        {nutritionFeatures.map((feature, i) => (
          <Link href={feature.href} key={feature.href} className="block">
            <motion.div 
                initial="hidden"
                animate="visible"
                variants={cardVariants}
                custom={i + 2}
            >
              <Card className="glassmorphic hover:bg-primary/10 transition-colors duration-300">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <feature.icon className="h-8 w-8 text-primary text-opacity-90" />
                    <div>
                      <CardTitle className="text-lg text-foreground/80">{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className='text-secondary'>
                      <ChevronLeft className="h-6 w-6"/>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Link>
        ))}
      </div>

       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                <Button asChild variant="secondary" className='snap-center flex-shrink-0 glassmorphic'>
                    <Link href="/calorie-tracker/add" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <Camera className='h-6 w-6'/>
                        <span className='text-xs mt-1'>اضافه کردن غذا</span>
                    </Link>
                </Button>
                <Button asChild variant="secondary" className='snap-center flex-shrink-0 glassmorphic'>
                    <Link href="/meal-planner/add" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <ChefHat className='h-6 w-6'/>
                        <span className='text-xs mt-1'>برنامه غذایی</span>
                    </Link>
                </Button>
                <Button asChild variant="secondary" className='snap-center flex-shrink-0 glassmorphic'>
                    <Link href="/scanner/new" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <ScanLine className='h-6 w-6'/>
                        <span className='text-xs mt-1'>اسکن محصول</span>
                    </Link>
                </Button>
                 <Button asChild variant="secondary" className='snap-center flex-shrink-0 glassmorphic'>
                    <Link href="/fasting/setup" className='flex flex-col h-20 w-20 items-center justify-center text-center'>
                        <Timer className='h-6 w-6'/>
                        <span className='text-xs mt-1'>تنظیم روزه</span>
                    </Link>
                </Button>
            </div>
       </div>
    </div>
  );
}
