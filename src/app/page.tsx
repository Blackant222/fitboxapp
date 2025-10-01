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
  ChevronLeft,
  Flame,
  Activity,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';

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
  return (
    <div className="space-y-6">
      {/* Health Summary Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Calorie Summary */}
        <Link href="/calorie-tracker">
            <motion.div custom={0} initial="hidden" animate="visible" variants={bentoVariants}>
                <Card className="glassmorphic h-full hover:bg-glass/80 transition-colors duration-300">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                            <Flame className="w-4 h-4 text-accent-400" />
                            خلاصه کالری
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                         <p className="text-2xl font-bold text-accent-400">1200<span className="text-sm text-muted-foreground">/2000</span></p>
                         <p className="text-xs text-muted-foreground">kcal</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
        {/* Fasting Status */}
        <Link href="/fasting">
             <motion.div custom={1} initial="hidden" animate="visible" variants={bentoVariants}>
                <Card className="glassmorphic h-full hover:bg-glass/80 transition-colors duration-300">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                             <Zap className="w-4 h-4 text-secondary-400" />
                            وضعیت روزه‌داری
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <p className="text-xl font-bold text-secondary-400 animate-pulse">۲:۰۰:۰۰</p>
                        <p className="text-xs text-muted-foreground">باقی‌مانده</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
        {/* Workout Summary */}
        <Link href="/workouts">
            <motion.div custom={2} initial="hidden" animate="visible" variants={bentoVariants}>
                <Card className="glassmorphic h-full hover:bg-glass/80 transition-colors duration-300">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                           <Dumbbell className="w-4 h-4 text-primary-400" />
                           خلاصه تمرین
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <p className="text-2xl font-bold text-primary-400">2400<span className="text-sm text-muted-foreground">kg</span></p>
                        <p className="text-xs text-muted-foreground">حجم امروز</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
        {/* Challenge Progress */}
        <Link href="/challenges">
            <motion.div custom={3} initial="hidden" animate="visible" variants={bentoVariants}>
                <Card className="glassmorphic h-full hover:bg-glass/80 transition-colors duration-300">
                    <CardHeader className="p-4">
                        <CardTitle className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-accent-300" />
                            پیشرفت چالش
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                         <p className="text-2xl font-bold text-accent-300">۵<span className="text-sm text-muted-foreground">/۳۰</span></p>
                         <p className="text-xs text-muted-foreground">روز</p>
                    </CardContent>
                </Card>
            </motion.div>
        </Link>
      </div>

      {/* Main Cards */}
      <div className="space-y-4">
        <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
          <Card className="glassmorphic">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-foreground/80">چالش پلانک</p>
                <p className="text-sm text-muted-foreground">روز ۵ از ۳۰</p>
              </div>
              <Button size="sm" variant="secondary" asChild>
                <Link href="/challenges/plank">مشاهده</Link>
              </Button>
            </CardContent>
             <div className="px-4 pb-4">
               <Progress value={16} />
             </div>
          </Card>
        </motion.div>

        <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className="glassmorphic">
                 <CardContent className="p-4 flex items-center justify-between">
                    <div>
                        <p className="font-semibold text-foreground/80">وضعیت روزه‌داری</p>
                        <p className="text-sm text-muted-foreground">ناشتا: ۲ ساعت باقی‌مانده</p>
                    </div>
                    <Button size="sm" variant="secondary" asChild>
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
                     <Button size="sm" variant="secondary" asChild>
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
                    <Button size="sm" variant="secondary" asChild>
                        <Link href="/workouts/1">مشاهده</Link>
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
      </div>

      {/* Quick Access Carousel */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
            <motion.div custom={0} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild variant="secondary" className="snap-center flex-shrink-0 w-28 h-24 flex-col gap-2">
                    <Link href="/workouts/new">
                        <Dumbbell className='h-6 w-6'/>
                        <span className="text-xs">ثبت تمرین</span>
                    </Link>
                </Button>
            </motion.div>
             <motion.div custom={1} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild variant="secondary" className="snap-center flex-shrink-0 w-28 h-24 flex-col gap-2">
                    <Link href="/scanner/new">
                        <ScanLine className='h-6 w-6'/>
                        <span className="text-xs">اسکن محصول</span>
                    </Link>
                </Button>
            </motion.div>
             <motion.div custom={2} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild variant="secondary" className="snap-center flex-shrink-0 w-28 h-24 flex-col gap-2">
                    <Link href="/calorie-tracker/add">
                        <Utensils className='h-6 w-6'/>
                        <span className="text-xs">اضافه کردن غذا</span>
                    </Link>
                </Button>
            </motion.div>
             <motion.div custom={3} initial="hidden" animate="visible" variants={bentoVariants}>
                <Button asChild variant="secondary" className="snap-center flex-shrink-0 w-28 h-24 flex-col gap-2">
                    <Link href="/teams">
                        <Users className='h-6 w-6'/>
                        <span className="text-xs">گروه‌ها</span>
                    </Link>
                </Button>
            </motion.div>
        </div>
    </div>
  );
