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
import { useEffect } from 'react';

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
  const { user, challenges } = useData();

  useEffect(() => {
    if (typeof window !== 'undefined' && !user.onboarded) {
      router.replace('/onboarding');
    }
  }, [user, router]);
  
  // A simple way to get the active challenge, assuming the first one is active.
  const activeChallenge = challenges.find(c => c.progress < c.totalDays);
  const activeChallengeProgress = activeChallenge ? (activeChallenge.progress / activeChallenge.totalDays) * 100 : 0;
  
  if (!user.onboarded) {
    // Render a loading state or nothing while redirecting
    return null;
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
        <Link href="/calorie-tracker">
            <motion.div custom={0} initial="hidden" animate="visible" variants={bentoVariants}  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
                <Card className="glassmorphic h-full">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                            <Flame className="w-4 h-4 text-accent" />
                            خلاصه کالری
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                         <p className="text-2xl font-bold text-accent">1200<span className="text-sm text-muted-foreground">/2000</span></p>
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
                        <p className="text-xl font-bold text-secondary animate-pulse">۲:۰۰:۰۰</p>
                        <p className="text-xs text-muted-foreground">باقی‌مانده</p>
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
                        <p className="text-2xl font-bold text-primary">2400<span className="text-sm text-muted-foreground">kg</span></p>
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
                         <p className="text-2xl font-bold text-accent/80">{activeChallenge?.progress || 0}<span className="text-sm text-muted-foreground">/{activeChallenge?.totalDays || 30}</span></p>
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

        <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className="glassmorphic">
                 <CardContent className="p-4 flex items-center justify-between">
                    <div>
                        <p className="font-semibold text-foreground/80">وضعیت روزه‌داری</p>
                        <p className="text-sm text-muted-foreground">ناشتا: ۲ ساعت باقی‌مانده</p>
                    </div>
                    <Button size="sm" asChild className="glassmorphic">
                        <Link href="/fasting">جزئیات</Link>
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
        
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

        <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className="glassmorphic">
                 <CardContent className="p-4 flex items-center justify-between">
                    <div>
                        <p className="font-semibold text-foreground/80">آخرین تمرین: پرس سینه</p>
                        <p className="text-sm text-muted-foreground">۱۴۰۳/۰۴/۲۲ - ۳ ست ۱۰ تکرار</p>
                    </div>
                    <Button size="sm" asChild className="glassmorphic">
                        <Link href="/workouts/1">مشاهده</Link>
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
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
