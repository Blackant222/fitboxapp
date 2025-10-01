'use client';

import { useState, useRef } from 'react';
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
import { estimateCaloriesFromPhoto, CalorieEstimationFromPhotoOutput } from '@/ai/flows/calorie-estimation-from-photo';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AddMealPage() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<CalorieEstimationFromPhotoOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        handleEstimation(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleEstimation = async (photoDataUri: string) => {
    setIsLoading(true);
    setResult(null);

    try {
      const estimationResult = await estimateCaloriesFromPhoto({ photoDataUri });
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

  const handleSave = () => {
    // Logic to save meal data
    toast({
        title: "وعده غذایی ذخیره شد",
        description: "این وعده به گزارش روزانه شما اضافه شد.",
    });
    router.push('/calorie-tracker');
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
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="photo"><Camera className="ml-2 h-4 w-4"/>با عکس</TabsTrigger>
          <TabsTrigger value="manual"><PenSquare className="ml-2 h-4 w-4"/>دستی</TabsTrigger>
        </TabsList>
        <TabsContent value="photo">
            <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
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
                        <Card className="mt-4 bg-secondary/30">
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
                    <Button onClick={handleSave} disabled={!result} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        <Save className="ml-2 h-4 w-4" />
                        ذخیره وعده غذایی
                    </Button>
                </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="manual">
             <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
                <CardHeader>
                    <CardTitle>ورود دستی</CardTitle>
                    <CardDescription>اطلاعات وعده غذایی را به صورت دستی وارد کنید.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input placeholder="نام غذا" className="bg-background/20"/>
                    <Input type="number" placeholder="کالری" className="bg-background/20"/>
                     <Input placeholder="پروتئین (گرم)" className="bg-background/20"/>
                     <Input placeholder="کربوهیدرات (گرم)" className="bg-background/20"/>
                     <Input placeholder="چربی (گرم)" className="bg-background/20"/>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSave} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        <Save className="ml-2 h-4 w-4" />
                        ذخیره وعده غذایی
                    </Button>
                </CardFooter>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
