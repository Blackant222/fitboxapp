// src/app/(utils)/onboarding/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Dumbbell, Target, Heart, Utensils, User, Cake, Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useData } from '@/hooks/use-data';
import { useToast } from '@/hooks/use-toast';
import type { User as UserType } from '@/lib/types';
import { recommendCalorieGoal } from '@/ai/flows/recommend-calorie-goal';


type FormValues = Omit<UserType, 'id' | 'onboarded' | 'teams' | 'bmi' | 'bmr' | 'calorieGoal'>;

const steps = [
  { id: 'welcome', title: 'به فیت‌باکس خوش آمدید!', icon: Dumbbell },
  { id: 'personal-info', title: 'اطلاعات شخصی', icon: User },
  { id: 'fitness-level', title: 'سطح آمادگی جسمانی', icon: Heart },
  { id: 'goals', title: 'اهداف شما', icon: Target },
  { id: 'preferences', title: 'ترجیحات شما', icon: Utensils },
  { id: 'ready', title: 'آماده برای شروع', icon: Cake },
];

const goalOptions = [
    { id: "weight_loss", label: "کاهش وزن" },
    { id: "muscle_gain", label: "افزایش عضله" },
    { id: "endurance", label: "استقامت" },
    { id: "general_fitness", label: "تناسب عمومی" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { user, completeOnboarding, loading } = useData();
  const { toast } = useToast();

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
        name: user?.name || '',
        age: user?.age || 18,
        gender: user?.gender || 'male',
        weight: user?.weight || 70,
        height: user?.height || 170,
        fitnessLevel: user?.fitnessLevel || 'beginner',
        goals: user?.goals || [],
        diet: user?.diet || 'omnivore',
        fasting: user?.fasting || false,
        notifications: user?.notifications || 'push',
    }
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsSubmitting(true);
    try {
      const bmi = data.weight / ((data.height / 100) ** 2);
      let bmr;
      if (data.gender === 'male') {
        bmr = 66 + (13.7 * data.weight) + (5 * data.height) - (6.8 * data.age);
      } else {
        bmr = 655 + (9.6 * data.weight) + (1.8 * data.height) - (4.7 * data.age);
      }

      const { goal: calorieGoal } = await recommendCalorieGoal({
            bmi,
            bmr,
            goals: data.goals,
            activityLevel: 'moderate', // Assuming moderate for now
      });
      
      await completeOnboarding({ ...data, bmi, bmr, calorieGoal });

      toast({
        title: "خوش آمدید!",
        description: "پروفایل شما با موفقیت ساخته شد."
      });
      router.push('/');
    } catch (error) {
        console.error("Onboarding submission failed:", error);
        toast({
            title: "خطا در ثبت‌نام",
            description: "مشکلی در ذخیره اطلاعات پیش آمد. لطفا دوباره تلاش کنید.",
            variant: "destructive"
        });
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const handleNext = () => {
     // Trigger validation before proceeding
     // This part is a bit tricky with react-hook-form and multi-step forms
     // A more robust solution might involve libraries like `zod` for schema validation per step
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

  useEffect(() => {
    // If user is already onboarded, redirect to home
    if (!loading && user?.onboarded) {
      router.replace('/');
    }
  }, [user, loading, router]);


  const progress = ((currentStep + 1) / steps.length) * 100;
  const step = steps[currentStep];
  const Icon = step.icon;
  
  if (loading) {
    return <div className="flex justify-center items-center h-full"><Loader2 className="w-12 h-12 text-primary animate-spin" /></div>
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <div className="w-full max-w-md space-y-6">
        <Card className="text-center p-8 glassmorphic">
          <CardHeader>
            <Icon className="h-20 w-20 text-primary mx-auto mb-4" strokeWidth={1.5} />
            <CardTitle className="text-2xl font-bold">{step.title}</CardTitle>
             <CardDescription>
                {currentStep === 0 && "اپلیکیشن جامع شما برای سلامتی."}
                {currentStep === 1 && "برای محاسبه BMI و ارائه پیشنهادهای بهتر."}
                {currentStep === 2 && "صادقانه انتخاب کنید."}
                {currentStep === 3 && "می‌توانید چند مورد را انتخاب کنید."}
                {currentStep === 4 && "این به ما کمک می‌کند تا برنامه شما را بهتر شخصی‌سازی کنیم."}
                {currentStep === 5 && "بیایید سفر شما را آغاز کنیم."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form>
              {currentStep === 0 && (
                  <p className='text-muted-foreground'>بیایید با چند سوال ساده، برنامه را برای شما شخصی‌سازی کنیم.</p>
              )}
              {currentStep === 1 && (
                <div className="space-y-4 text-right">
                  <div>
                    <Label htmlFor="name">نام</Label>
                    <Input id="name" {...register('name', { required: true })} className="bg-background/20" />
                    {errors.name && <p className="text-destructive text-xs mt-1">لطفا نام خود را وارد کنید.</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="age">سن</Label>
                      <Input id="age" type="number" {...register('age', { required: true, min: 18, max: 100 })} className="bg-background/20 text-center" />
                      {errors.age && <p className="text-destructive text-xs mt-1">سن معتبر</p>}
                    </div>
                    <div>
                      <Label htmlFor="gender">جنسیت</Label>
                      <Select onValueChange={(val) => setValue('gender', val as any)} defaultValue={watch('gender')}>
                        <SelectTrigger className="bg-background/20">
                          <SelectValue placeholder="انتخاب کنید" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">مرد</SelectItem>
                          <SelectItem value="female">زن</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <div>
                          <Label htmlFor="weight">وزن (کیلوگرم)</Label>
                          <Input id="weight" type="number" {...register('weight', { required: true, min: 30, max: 300 })} className="bg-background/20 text-center" />
                          {errors.weight && <p className="text-destructive text-xs mt-1">وزن معتبر</p>}
                      </div>
                      <div>
                          <Label htmlFor="height">قد (سانتی‌متر)</Label>
                          <Input id="height" type="number" {...register('height', { required: true, min: 100, max: 250 })} className="bg-background/20 text-center" />
                          {errors.height && <p className="text-destructive text-xs mt-1">قد معتبر</p>}
                      </div>
                  </div>
                </div>
              )}
              {currentStep === 2 && (
                <RadioGroup onValueChange={(val) => setValue('fitnessLevel', val as any)} defaultValue={watch('fitnessLevel')} className="space-y-2" dir='rtl'>
                  <Label className="flex items-center space-x-2 space-x-reverse p-4 rounded-lg bg-card/80 border border-border cursor-pointer">
                      <RadioGroupItem value="beginner" id="beginner" />
                      <span>تازه‌کار: به تازگی شروع کرده‌ام</span>
                  </Label>
                  <Label className="flex items-center space-x-2 space-x-reverse p-4 rounded-lg bg-card/80 border border-border cursor-pointer">
                      <RadioGroupItem value="intermediate" id="intermediate" />
                      <span>متوسط: گاهی ورزش می‌کنم</span>
                  </Label>
                  <Label className="flex items-center space-x-2 space-x-reverse p-4 rounded-lg bg-card/80 border border-border cursor-pointer">
                      <RadioGroupItem value="advanced" id="advanced" />
                      <span>پیشرفته: به طور منظم ورزش می‌کنم</span>
                  </Label>
                </RadioGroup>
              )}
              {currentStep === 3 && (
                  <div className="space-y-2 text-right">
                      {goalOptions.map(goal => (
                          <div key={goal.id} className="flex items-center space-x-2 space-x-reverse p-3 rounded-lg bg-card/80 border border-border">
                              <Checkbox 
                                  id={goal.id}
                                  checked={watch('goals').includes(goal.id)}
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
                      {errors.goals && <p className="text-destructive text-xs mt-1">حداقل یک هدف را انتخاب کنید.</p>}
                  </div>
              )}
              {currentStep === 4 && (
                  <div className="space-y-6 text-right">
                      <div>
                          <Label htmlFor="diet">ترجیحات غذایی</Label>
                          <Select onValueChange={(val) => setValue('diet', val as any)} defaultValue={watch('diet')}>
                            <SelectTrigger className="bg-background/20">
                              <SelectValue placeholder="انتخاب کنید" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="omnivore">همه‌چیزخوار</SelectItem>
                              <SelectItem value="vegetarian">گیاه‌خوار</SelectItem>
                              <SelectItem value="vegan">وگان</SelectItem>
                              <SelectItem value="keto">کتوژنیک</SelectItem>
                            </SelectContent>
                          </Select>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border p-4">
                          <Label htmlFor="fasting-interest">علاقه به روزه‌داری متناوب</Label>
                          <Switch id="fasting-interest" checked={watch('fasting')} onCheckedChange={(checked) => setValue('fasting', checked)} />
                      </div>
                      <div>
                          <Label htmlFor="notifications">ترجیح نوتیفیکیشن</Label>                          <Select onValueChange={(val) => setValue('notifications', val as any)} defaultValue={watch('notifications')}>
                            <SelectTrigger className="bg-background/20">
                              <SelectValue placeholder="انتخاب کنید" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="push">پوش نوتیفیکیشن</SelectItem>
                              <SelectItem value="email">ایمیل</SelectItem>
                              <SelectItem value="none">هیچکدام</SelectItem>
                            </SelectContent>
                          </Select>
                      </div>
                  </div>
              )}
              {currentStep === 5 && (
                  <div className="text-center space-y-4">
                      {isSubmitting ? (
                          <>
                              <Loader2 className="h-12 w-12 text-primary mx-auto animate-spin" />
                              <p className='text-muted-foreground'>در حال شخصی‌سازی برنامه شما...</p>
                          </>
                      ) : (
                          <p className='text-muted-foreground'>شما همیشه می‌توانید این موارد را در تنظیمات تغییر دهید.</p>
                      )}
                  </div>
              )}
            </form>
          </CardContent>
        </Card>

        <div className="px-4">
            <Progress value={progress} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button onClick={handleBack} variant="outline" disabled={currentStep === 0 || isSubmitting}>
            قبلی
          </Button>
          <Button onClick={handleNext} className="w-full glassmorphic" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="ml-2 h-4 w-4 animate-spin"/> : null}
            {currentStep === steps.length - 1 ? (isSubmitting ? 'در حال آماده‌سازی...' : 'اتمام') : 'بعدی'}
          </Button>
        </div>
      </div>
    </div>
  );
}
