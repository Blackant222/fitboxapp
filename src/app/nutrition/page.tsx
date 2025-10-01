// src/app/nutrition/page.tsx
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Camera, ChefHat, Timer, ScanLine, Utensils, Calendar, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const nutritionFeatures = [
  {
    href: '/calorie-tracker',
    title: 'شمارنده کالری',
    description: 'هدف: ۲۰۰۰, مصرف: ۱۲۰۰ کالری',
    icon: Camera
  },
  {
    href: '/meal-planner',
    title: 'برنامه‌ریز غذا',
    description: 'شام امشب: سالاد مرغ',
    icon: ChefHat
  },
  {
    href: '/fasting',
    title: 'ردیاب روزه',
    description: 'ناشتا: ۳ ساعت باقی‌مانده',
    icon: Timer
  },
  {
    href: '/scanner',
    title: 'اسکنر محصول',
    description: 'آخرین اسکن: شیر, ۱۲۰ کالری',
    icon: ScanLine
  },
];

export default function NutritionPage() {
    const calorieImage = PlaceHolderImages.find(img => img.id === 'dashboardCalories');

  return (
    <div className="space-y-6">
       <Card className="bg-card/60 backdrop-blur-sm shadow-lg border-primary/20">
        <CardHeader>
          <div className='flex justify-between items-center'>
            <div>
                <CardTitle className="text-primary">تغذیه شما</CardTitle>
                <CardDescription>علی، امروز چطور به هدفت نزدیک می‌شی؟</CardDescription>
            </div>
            <Avatar className="h-12 w-12 border-2 border-primary/50">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" />
              <AvatarFallback>ش</AvatarFallback>
            </Avatar>
          </div>
        </CardHeader>
      </Card>
      
      <div className="space-y-4">
        <Card className="bg-card/60 backdrop-blur-sm shadow-lg border-l-4 border-primary">
            <CardContent className="p-4 flex items-center justify-between">
                <div className='space-y-2'>
                    <CardTitle className='text-lg'>شمارنده کالری</CardTitle>
                    <p className='text-2xl font-bold text-accent'>۱۲۰۰<span className='text-sm text-muted-foreground'>/۲۰۰۰ kcal</span></p>
                </div>
                 <div className="relative h-20 w-20">
                    <svg className="h-full w-full" viewBox="0 0 36 36">
                        <path
                        d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        className="stroke-current text-muted"
                        strokeWidth="2"
                        />
                        <path
                        className="stroke-current text-accent"
                        strokeWidth="2"
                        strokeDasharray="60, 100"
                        strokeLinecap="round"
                        d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        />
                    </svg>
                 </div>
            </CardContent>
        </Card>

        {nutritionFeatures.slice(1).map(feature => (
          <Link href={feature.href} key={feature.href} className="block">
            <Card className="bg-card/60 backdrop-blur-sm shadow-lg hover:bg-card/80 transition-colors">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                  <div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className='text-secondary'>
                    <ChevronLeft className="h-6 w-6"/>
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="flex gap-4 overflow-x-auto snap-x-mandatory pb-4">
                <Button asChild variant="outline" className='snap-center flex-shrink-0'>
                    <Link href="/calorie-tracker/add" className='flex flex-col h-20 w-20'>
                        <Camera className='h-6 w-6'/>
                        <span>اضافه کردن غذا</span>
                    </Link>
                </Button>
                <Button asChild variant="outline" className='snap-center flex-shrink-0'>
                    <Link href="/meal-planner/add" className='flex flex-col h-20 w-20'>
                        <ChefHat className='h-6 w-6'/>
                        <span>برنامه غذایی</span>
                    </Link>
                </Button>
                <Button asChild variant="outline" className='snap-center flex-shrink-0'>
                    <Link href="/scanner/new" className='flex flex-col h-20 w-20'>
                        <ScanLine className='h-6 w-6'/>
                        <span>اسکن محصول</span>
                    </Link>
                </Button>
                 <Button asChild variant="outline" className='snap-center flex-shrink-0'>
                    <Link href="/fasting/setup" className='flex flex-col h-20 w-20'>
                        <Timer className='h-6 w-6'/>
                        <span>تنظیم روزه</span>
                    </Link>
                </Button>
            </div>
       </div>
    </div>
  );
}

// Dummy ChevronLeft for now
const ChevronLeft = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m15 18-6-6 6-6"/></svg>
)
