"use client";

import { useState, useRef, useEffect } from "react";
import { Camera, Loader2, PlusCircle, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { estimateCaloriesFromPhoto, CalorieEstimationFromPhotoOutput } from "@/ai/flows/calorie-estimation-from-photo";
import Image from "next/image";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function CalorieTrackerPage() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<CalorieEstimationFromPhotoOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleEstimation = async () => {
    if (!preview) {
      toast({
        title: "عکسی انتخاب نشده",
        description: "لطفا ابتدا یک عکس از وعده غذایی خود انتخاب کنید.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const estimationResult = await estimateCaloriesFromPhoto({ photoDataUri: preview });
      setResult(estimationResult);
    } catch (error) {
      console.error(error);
      toast({
        title: "تخمین ناموفق بود",
        description: "امکان تخمین کالری از روی عکس وجود ندارد. لطفا دوباره تلاش کنید.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">کالری شمار</h1>
        <p className="text-muted-foreground">
          کالری را از روی عکس غذا تخمین بزنید یا دستی اضافه کنید.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle>تخمین از روی عکس</CardTitle>
            <CardDescription>برای تخمین با هوش مصنوعی، یک عکس از وعده غذایی خود آپلود کنید.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative flex justify-center items-center h-64 border-2 border-dashed rounded-lg bg-background/20">
              {preview ? (
                <Image src={preview} alt="پیش‌نمایش غذا" fill className="object-contain rounded-lg" />
              ) : (
                <div className="text-center text-muted-foreground">
                  <Camera className="mx-auto h-12 w-12" />
                  <p>پیش‌نمایش عکس اینجا ظاهر می‌شود</p>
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
            {result && (
              <Card className="bg-secondary/30">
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
            <Button onClick={handleEstimation} disabled={isLoading || !preview} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? (
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="ml-2 h-4 w-4" />
              )}
              {isLoading ? "در حال تخمین..." : "تخمین کالری"}
            </Button>
          </CardFooter>
        </Card>

        <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle>ورود دستی</CardTitle>
             <CardDescription>یک وعده یا میان‌وعده را به صورت دستی ثبت کنید.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Input placeholder="ماده غذایی (مثلا سیب)" className="bg-background/20"/>
             <Input type="number" placeholder="کالری (مثلا ۹۵)" className="bg-background/20"/>
          </CardContent>
          <CardFooter>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              <PlusCircle className="ml-2 h-4 w-4" />
              افزودن به گزارش
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
