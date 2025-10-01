// src/app/(utils)/onboarding/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Dumbbell, Target, Heart, Utensils, User } from 'lucide-react';

type FormValues = {
  weight: number;
  height: number;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
};

const steps = [
  { id: 'welcome', title: 'به فیت‌باکس خوش آمدید!', icon: Dumbbell },
  { id: 'personal-info', title: 'اطلاعات شخصی', icon: User },
  { id: 'fitness-level', title: 'سطح آمادگی جسمانی', icon: Heart },
  { id: 'goals', title: 'اهداف شما', icon: Target },
  { id: 'ready', title: 'آماده برای شروع', icon: Utensils },
];

const goalOptions = [
    { id: "weight_loss", label: "کاهش وزن" },
    { id: "muscle_gain", label: "افزایش عضله" },
    { id: "endurance", label: "استقامت" },
    { id: "general_fitness", label: "تناسب عمومی" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
        goals: []
    }
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    // In a real app, save data to user profile
    console.log(data);
    const bmi = data.weight / ((data.height / 100) ** 2);
    console.log('Calculated BMI:', bmi.toFixed(2));
    router.push('/');
  };
  
  const handleNext = () => {
     if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit(onSubmit)();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;
  const step = steps[currentStep];
  const Icon = step.icon;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <div className="w-full max-w-md space-y-6">
        <Card className="shadow-soft text-center p-8">
          <CardHeader>
            <Icon className="h-20 w-20 text-primary mx-auto mb-4" strokeWidth={1.5} />
            <CardTitle className="text-2xl font-bold">{step.title}</CardTitle>
             <CardDescription>
                {currentStep === 0 && "اپلیکیشن جامع شما برای سلامتی."}
                {currentStep === 1 && "برای محاسبه BMI و ارائه پیشنهادهای بهتر."}
                {currentStep === 2 && "صادقانه انتخاب کنید."}
                {currentStep === 3 && "می‌توانید چند مورد را انتخاب کنید."}
                {currentStep === 4 && "بیایید سفر شما را آغاز کنیم."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {currentStep === 0 && (
                <p className='text-muted-foreground'>بیایید با چند سوال ساده، برنامه را برای شما شخصی‌سازی کنیم.</p>
            )}
            {currentStep === 1 && (
              <div className="space-y-4 text-right">
                <div>
                  <Label htmlFor="weight">وزن (کیلوگرم)</Label>
                  <Input id="weight" type="number" {...register('weight', { required: true, min: 30, max: 300 })} className="shadow-soft-inset text-center" />
                   {errors.weight && <p className="text-destructive text-xs mt-1">لطفا وزن معتبر وارد کنید.</p>}
                </div>
                <div>
                  <Label htmlFor="height">قد (سانتی‌متر)</Label>
                  <Input id="height" type="number" {...register('height', { required: true, min: 100, max: 250 })} className="shadow-soft-inset text-center" />
                   {errors.height && <p className="text-destructive text-xs mt-1">لطفا قد معتبر وارد کنید.</p>}
                </div>
              </div>
            )}
            {currentStep === 2 && (
              <RadioGroup onValueChange={(val) => setValue('fitnessLevel', val as any)} className="space-y-2" dir='rtl'>
                <Label className="flex items-center space-x-2 space-x-reverse p-4 rounded-lg bg-secondary shadow-soft cursor-pointer">
                    <RadioGroupItem value="beginner" id="beginner" />
                    <span>تازه‌کار: به تازگی شروع کرده‌ام</span>
                </Label>
                <Label className="flex items-center space-x-2 space-x-reverse p-4 rounded-lg bg-secondary shadow-soft cursor-pointer">
                    <RadioGroupItem value="intermediate" id="intermediate" />
                    <span>متوسط: گاهی ورزش می‌کنم</span>
                </Label>
                <Label className="flex items-center space-x-2 space-x-reverse p-4 rounded-lg bg-secondary shadow-soft cursor-pointer">
                    <RadioGroupItem value="advanced" id="advanced" />
                    <span>پیشرفته: به طور منظم ورزش می‌کنم</span>
                </Label>
              </RadioGroup>
            )}
            {currentStep === 3 && (
                <div className="space-y-2 text-right">
                    {goalOptions.map(goal => (
                        <div key={goal.id} className="flex items-center space-x-2 space-x-reverse p-3 rounded-lg bg-secondary shadow-soft">
                             <Checkbox 
                                id={goal.id}
                                onCheckedChange={(checked) => {
                                    const currentGoals = watch('goals');
                                    if(checked) {
                                        setValue('goals', [...currentGoals, goal.id]);
                                    } else {
                                        setValue('goals', currentGoals.filter(g => g !== goal.id));
                                    }
                                }}
                             />
                             <Label htmlFor={goal.id} className="flex-1 cursor-pointer">{goal.label}</Label>
                        </div>
                    ))}
                </div>
            )}
            {currentStep === 4 && (
                <p className='text-muted-foreground'>شما همیشه می‌توانید این موارد را در تنظیمات تغییر دهید.</p>
            )}
          </CardContent>
        </Card>

        <div className="px-4">
            <Progress value={progress} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button onClick={handleBack} variant="outline" disabled={currentStep === 0}>
            قبلی
          </Button>
          <Button onClick={handleNext} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {currentStep === steps.length - 1 ? 'اتمام' : 'بعدی'}
          </Button>
        </div>
      </div>
    </div>
  );
}
