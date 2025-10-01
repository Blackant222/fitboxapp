// src/app/page.tsx
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dumbbell,
  ScanLine,
  Utensils,
  Users,
  Flame,
  Activity,
  Zap,
  Home as HomeIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { useRouter } from 'next/navigation';
import { useData } from '@/hooks/use-data';
import { useEffect, useState } from 'react';
import { generateMotivationalTip } from '@/ai/flows/generate-motivational-tip';
import { Spinner } from '@/components/Spinner';

const bentoVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 20,
      delay: i * 0.1,
    },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 20,
      delay: 0.4 + i * 0.1,
    },
  }),
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, challenges, meals, fastingState, fastingStartTime, workouts } = useData();
  const [fastingTimer, setFastingTimer] = useState('۰۰:۰۰:۰۰');
  const [motivationalTip, setMotivationalTip] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && !user.onboarded) {
      router.replace('/onboarding');
    }
  }, [user, router]);

  // Fasting timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (fastingState === "fasting" && fastingStartTime) {
      const FAST_DURATION = 16 * 60 * 60 * 1000; // Assuming 16-hour fast
      const updateTimer = () => {
        const endTime = fastingStartTime + FAST_DURATION;
        const remainingTime = Math.max(0, endTime - Date.now());
        const hours = Math.floor(remainingTime / 3600000).toString().padStart(2, '0');
        const minutes = Math.floor((remainingTime % 3600000) / 60000).toString().padStart(2, '0');
        const seconds = Math.floor((remainingTime % 60000) / 1000).toString().padStart(2, '0');
        setFastingTimer(`${hours}:${minutes}:${seconds}`);
      };
      updateTimer();
      timer = setInterval(updateTimer, 1000);
    } else {
      setFastingTimer('۰۰:۰۰:۰۰');
    }
    return () => clearInterval(timer);
  }, [fastingState, fastingStartTime]);

  // AI Motivational Tip effect
  useEffect(() => {
    const fetchTip = async () => {
        if (!user.onboarded) return;
        const activeChallenge = challenges.find(c => c.progress < c.totalDays);
        try {
            const { tip } = await generateMotivationalTip({
                name: user.name,
                goals: user.goals,
                fitnessLevel: user.fitnessLevel,
                progress: {
                    challenges: activeChallenge ? { name: activeChallenge.name, progress: activeChallenge.progress, totalDays: activeChallenge.totalDays } : undefined,
                    workouts: { count: workouts.length }
                }
            });
            setMotivationalTip(tip);
        } catch (error) {
            console.error("Failed to generate motivational tip:", error);
            setMotivationalTip("هر روز یک قدم به سوی هدف نزدیک‌تر شو!");
        }
    };
    fetchTip();
  }, [user, challenges, workouts]);
  
  // A simple way to get the active challenge, assuming the first one is active.
  const activeChallenge = challenges.find(c => c.progress < c.totalDays);
  const activeChallengeProgress = activeChallenge ? (activeChallenge.progress / activeChallenge.totalDays) * 100 : 0;
  
  // Calculate consumed calories for today
  const consumedCalories = meals
    .filter(meal => new Date(meal.date).toDateString() === new Date().toDateString())
    .reduce((total, meal) => total + meal.calories, 0);

  // Calculate total workout volume for today
  const todayWorkoutVolume = workouts
    .filter(w => new Date(w.date).toDateString() === new Date().toDateString())
    .reduce((total, w) => {
        // Simple parsing of "sets x reps, weight kg"
        const parts = w.details.split(',');
        const weightPart = parts.find(p => p.includes('kg'));
        if (weightPart) {
            const weight = parseFloat(weightPart.replace('kg', '').trim());
            const setsReps = parts[0].split('x');
            const sets = parseInt(setsReps[0].trim());
            const reps = parseInt(setsReps[1].trim());
            return total + (sets * reps * weight);
        }
        return total;
    }, 0);

  const latestWorkout = workouts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  
  if (!user.onboarded) {
    // Render a loading state or nothing while redirecting
    return <div className='flex justify-center items-center h-screen'><Spinner className='w-12 h-12 text-primary' /></div>;
  }

  return (
    <div className="space-y-6">
        <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
             <Card className="glassmorphic text-center">
                <CardContent className="p-4">
                    <h2 className="text-2xl font-bold text-foreground/80">
                      {user.name ? `${user.name}، خوش آمدید!` : 'خوش آمدید!'}
                    </h2>
                    <p className="text-sm text-muted-foreground">امروز برای رسیدن به اهدافت آماده‌ای؟</p>
                </CardContent>
            </Card>
        </motion.div>

      {/* Health Summary Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Calorie Summary */}
        <Link href="/calorie-tracker/history">
            <motion.div custom={0} initial="hidden" animate="visible" variants={bentoVariants}  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
                <Card className="glassmorphic h-full">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                            <Flame className="w-4 h-4 text-accent" />
                            خلاصه کالری
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                         <p className="text-2xl font-bold text-accent">{consumedCalories}<span className="text-sm text-muted-foreground">/{user.calorieGoal || 2000}</span></p>
                         <p className="text-xs text-muted-foreground">kcal</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
        {/* Fasting Status */}
        <Link href="/fasting">
             <motion.div custom={1} initial="hidden" animate="visible" variants={bentoVariants}  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
                <Card className="glassmorphic h-full">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                             <Zap className="w-4 h-4 text-secondary" />
                            وضعیت روزه‌داری
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <p className={`text-xl font-bold text-secondary ${fastingState === 'fasting' && 'animate-pulse'}`}>{fastingTimer}</p>
                        <p className="text-xs text-muted-foreground">{fastingState === 'fasting' ? 'باقی‌مانده' : 'غیرفعال'}</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
        {/* Workout Summary */}
        <Link href="/workouts">
            <motion.div custom={2} initial="hidden" animate="visible" variants={bentoVariants} whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
                <Card className="glassmorphic h-full">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                           <Dumbbell className="w-4 h-4 text-primary" />
                           خلاصه تمرین
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <p className="text-2xl font-bold text-primary">{todayWorkoutVolume}<span className="text-sm text-muted-foreground">kg</span></p>
                        <p className="text-xs text-muted-foreground">حجم امروز</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
        {/* Challenge Progress */}
        <Link href="/challenges">
            <motion.div custom={3} initial="hidden" animate="visible" variants={bentoVariants} whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
                <Card className="glassmorphic h-full">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-accent/80" />
                            پیشرفت چالش
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                         <p className="text-2xl font-bold text-accent/80">{activeChallenge?.progress || 0}<span className="text-sm text-muted-foreground">/{activeChallenge?.totalDays || '۰'}</span></p>
                         <p className="text-xs text-muted-foreground">روز</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
      </div>

      {/* Main Cards */}
      <div className="space-y-4">
        {activeChallenge && (
          <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className="glassmorphic">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground/80">{activeChallenge.name}</p>
                  <p className="text-sm text-muted-foreground">روز {activeChallenge.progress} از {activeChallenge.totalDays}</p>
                </div>
                <Button size="sm" asChild className="glassmorphic">
                  <Link href={`/challenges/${activeChallenge.id}`}>مشاهده</Link>
                </Button>
              </CardContent>
               <div className="px-4 pb-4">
                 <Progress value={activeChallengeProgress} />
               </div>
            </Card>
          </motion.div>
        )}

        {motivationalTip ? (
          <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className="bg-primary/10 border-primary/20 glassmorphic">
                <CardContent className="p-4 flex items-center gap-3">
                    <Flame className="h-8 w-8 text-accent" />
                    <p className="text-primary font-semibold">{motivationalTip}</p>
                </CardContent>
            </Card>
          </motion.div>
        ) : null}
        
        <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
             <Card className="glassmorphic">
                <CardContent className="p-4 flex items-center justify-between">
                    <div>
                        <p className="font-semibold text-foreground/80">یادآوری دارو و مکمل</p>
                        <p className="text-sm text-muted-foreground">مدیریت در اپلیکیشن سینا</p>
                    </div>
                     <Button size="sm" asChild className="glassmorphic">
                        <a href="sina://app">باز کردن</a>
                    </Button>
                </CardContent>
            </Card>
        </motion.div>

        {latestWorkout && (
            <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants}>
                <Card className="glassmorphic">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="font-semibold text-foreground/80">آخرین تمرین: {latestWorkout.name}</p>
                            <p className="text-sm text-muted-foreground">{new Date(latestWorkout.date).toLocaleDateString('fa-IR')} - {latestWorkout.details}</p>
                        </div>
                        <Button size="sm" asChild className="glassmorphic">
                            <Link href={`/workouts/${latestWorkout.id}`}>مشاهده</Link>
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>
        )}
      </div>

       {/* Quick Access Grid */}
       <div className="grid grid-cols-2 gap-4">
            <motion.div custom={0} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild className="w-full h-24 flex-col gap-2 glassmorphic">
                    <Link href="/workouts/new">
                        <Dumbbell className='h-6 w-6'/>
                        <span className="text-xs">ثبت تمرین</span>
                    </Link>
                </Button>
            </motion.div>
             <motion.div custom={1} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild className="w-full h-24 flex-col gap-2 glassmorphic">
                    <Link href="/scanner/new">
                        <ScanLine className='h-6 w-6'/>
                        <span className="text-xs">اسکن محصول</span>
                    </Link>
                </Button>
            </motion.div>
             <motion.div custom={2} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild className="w-full h-24 flex-col gap-2 glassmorphic">
                    <Link href="/calorie-tracker/add">
                        <Utensils className='h-6 w-6'/>
                        <span className="text-xs">اضافه کردن غذا</span>
                    </Link>
                </Button>
            </motion.div>
             <motion.div custom={3} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild className="w-full h-24 flex-col gap-2 glassmorphic">
                    <Link href="/teams">
                        <Users className='h-6 w-6'/>
                        <span className="text-xs">گروه‌ها</span>
                    </Link>
                </Button>
            </motion.div>
        </div>
    </div>
  );
}
