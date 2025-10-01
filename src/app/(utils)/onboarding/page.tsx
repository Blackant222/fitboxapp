"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dumbbell, Camera, ChefHat, Target } from 'lucide-react';

const slides = [
  {
    icon: Dumbbell,
    title: "به فیت‌باکس خوش آمدید",
    description: "اپلیکیشن جامع شما برای ردیابی تمرینات، تغذیه و رسیدن به اهداف سلامتی.",
  },
  {
    icon: Camera,
    title: "ردیابی هوشمند کالری",
    description: " از غذای خود عکس بگیرید تا با هوش مصنوعی کالری و مواد مغذی آن را تخمین بزنیم.",
  },
  {
    icon: ChefHat,
    title: "آشپز شخصی شما",
    description: "بر اساس موادی که در خانه دارید، دستور پخت‌های سالم و خوشمزه دریافت کنید.",
  },
  {
    icon: Target,
    title: "آماده برای شروع",
    description: "بیایید با تعیین اهداف، سفر سلامتی شما را آغاز کنیم. شما می‌توانید این موارد را بعدا تغییر دهید.",
  },
];

export default function OnboardingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.push('/');
    }
  };
  
  const handleSkip = () => {
    router.push('/');
  }

  const slide = slides[currentSlide];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
       <div className="w-full max-w-md space-y-6">
        <Card className="shadow-soft text-center p-8">
            <CardContent className="flex flex-col items-center gap-6">
                <slide.icon className="h-24 w-24 text-primary" strokeWidth={1.5}/>
                <div className='space-y-2'>
                    <h2 className="text-2xl font-bold">{slide.title}</h2>
                    <p className="text-muted-foreground">{slide.description}</p>
                </div>
            </CardContent>
        </Card>
        
        <div className='flex items-center justify-center gap-2'>
            {slides.map((_, index) => (
                <div key={index} className={`h-2 w-2 rounded-full transition-all ${index === currentSlide ? 'w-6 bg-primary' : 'bg-muted'}`} />
            ))}
        </div>

        <div className="space-y-2">
            <Button onClick={handleNext} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {currentSlide === slides.length - 1 ? 'شروع' : 'بعدی'}
            </Button>
            {currentSlide < slides.length - 1 && (
                <Button onClick={handleSkip} variant="ghost" className="w-full">
                    رد کردن
                </Button>
            )}
        </div>
       </div>
    </div>
  );
}
