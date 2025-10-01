'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Loader2, Save, PenSquare } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useData } from '@/hooks/use-data';
import { useForm, SubmitHandler } from 'react-hook-form';

type ManualMealForm = {
  name: string;
  calories: number;
  nutrients: string;
}

type CalorieEstimationFromPhotoOutput = {
  estimatedCalories: number;
  estimatedNutrients: string;
}

const apiFetch = async (url: string, options: RequestInit = {}) => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    const res = await fetch(`${apiUrl}/api${url}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Something went wrong');
    }
    return res.json();
};

export default function AddMealPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<CalorieEstimationFromPhotoOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const { addMeal } = useData();

  const { register, handleSubmit, reset } = useForm<ManualMealForm>();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setPreview(dataUri);
        handleEstimation(dataUri);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleEstimation = async (photoDataUri: string) => {
    setIsLoading(true);
    setResult(null);

    try {
      const estimationResult = await apiFetch('/ai/estimate-calories', {
        method: 'POST',
        body: JSON.stringify({ photoDataUri })
      });
      setResult(estimationResult);
    } catch (error) {
      console.error(error);
      toast({
        title: 'تخمین ناموفق بود',
        description: 'امکان تخمین کالری از روی عکس وجود ندارد. لطفا دوباره تلاش کنید.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveFromPhoto = async () => {
    if(!result || !preview) return;
    
    await addMeal({
      name: `وعده تخمینی`,
      calories: result.estimatedCalories,
      nutrients: result.estimatedNutrients,
      photoUrl: preview
    });
    
    toast({
        title: "وعده غذایی ذخیره شد",
        description: "این وعده به گزارش روزانه شما اضافه شد.",
    });
    router.push('/calorie-tracker/history');
  }

  const onManualSubmit: SubmitHandler<ManualMealForm> = async (data) => {
    await addMeal({
      name: data.name,
      calories: Number(data.calories),
      nutrients: data.nutrients,
      photoUrl: `https://picsum.photos/seed/${data.name}/600/400`, // Placeholder image
    });

    toast({
      title: "وعده غذایی ذخیره شد",
      description: `${data.name} به گزارش روزانه شما اضافه شد.`,
    });
    reset();
    router.push('/calorie-tracker/history');
  }

  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">افزودن وعده غذایی</h1>
        <p className="text-muted-foreground">
           یک وعده غذایی را با عکس یا به صورت دستی اضافه کنید.
        </p>
      </div>

       <Tabs defaultValue="photo" className="w-full">
        <TabsList className="grid w-full grid-cols-2 glassmorphic">
          <TabsTrigger value="photo"><Camera className="ml-2 h-4 w-4"/>با عکس</TabsTrigger>
          <TabsTrigger value="manual"><PenSquare className="ml-2 h-4 w-4"/>دستی</TabsTrigger>
        </TabsList>
        <TabsContent value="photo">
            <Card className="glassmorphic">
                <CardHeader>
                    <CardTitle>تخمین با هوش مصنوعی</CardTitle>
                    <CardDescription>یک عکس از غذای خود آپلود کنید.</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="relative flex justify-center items-center h-64 border-2 border-dashed rounded-lg bg-background/20">
                        {preview ? (
                            <Image src={preview} alt="پیش‌نمایش غذا" fill className="object-contain rounded-lg" />
                        ) : (
                            <div className="text-center text-muted-foreground">
                            <Camera className="mx-auto h-12 w-12" />
                            <p>برای آپلود عکس کلیک کنید</p>
                            </div>
                        )}
                        <Input
                            id="picture"
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </div>
                     {isLoading && (
                        <div className="flex items-center justify-center h-24">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <p className="mr-2">در حال تخمین...</p>
                        </div>
                    )}
                    {result && (
                        <Card className="mt-4 bg-secondary/30 glassmorphic">
                            <CardHeader>
                            <CardTitle className="text-xl">نتیجه تخمین</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                            <p className="text-2xl font-bold text-accent">{result.estimatedCalories} kcal</p>
                            <p className="text-sm text-muted-foreground">{result.estimatedNutrients}</p>
                            </CardContent>
                        </Card>
                    )}
                </CardContent>
                 <CardFooter>
                    <Button onClick={handleSaveFromPhoto} disabled={!result || isLoading} className="w-full glassmorphic">
                        <Save className="ml-2 h-4 w-4" />
                        ذخیره وعده غذایی
                    </Button>
                </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="manual">
             <form onSubmit={handleSubmit(onManualSubmit)}>
              <Card className="glassmorphic">
                  <CardHeader>
                      <CardTitle>ورود دستی</CardTitle>
                      <CardDescription>اطلاعات وعده غذایی را به صورت دستی وارد کنید.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <Input {...register('name', { required: true })} placeholder="نام غذا" className="bg-background/20"/>
                      <Input {...register('calories', { required: true })} type="number" placeholder="کالری" className="bg-background/20"/>
                      <Input {...register('nutrients')} placeholder="مواد مغذی (مثلا: پروتئین ۳۰گرم...)" className="bg-background/20"/>
                  </CardContent>
                  <CardFooter>
                      <Button type="submit" className="w-full glassmorphic">
                          <Save className="ml-2 h-4 w-4" />
                          ذخیره وعده غذایی
                      </Button>
                  </CardFooter>
              </Card>
             </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
