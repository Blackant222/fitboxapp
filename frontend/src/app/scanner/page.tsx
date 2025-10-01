"use client";

import { useState } from "react";
import { Camera, Loader2, Send, AlertCircle } from "lucide-react";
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
import Image from "next/image";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type AnalyzeProductLabelOutput = {
    nutritionalInformation: string;
    healthWarnings: string;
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

export default function LabelScannerPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeProductLabelOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleAnalysis = async () => {
    if (!preview) {
      toast({
        title: "عکسی انتخاب نشده",
        description: "لطفا یک عکس از برچسب محصول انتخاب کنید.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const analysisResult = await apiFetch('/ai/analyze-label', {
          method: 'POST',
          body: JSON.stringify({ photoDataUri: preview })
      });
      setResult(analysisResult);
    } catch (error) {
      console.error(error);
      toast({
        title: "تحلیل ناموفق بود",
        description: "امکان تحلیل برچسب وجود ندارد. لطفا با یک عکس واضح دوباره تلاش کنید.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">اسکنر برچسب محصول</h1>
        <p className="text-muted-foreground">
          یک برچسب محصول را اسکن کنید تا اطلاعات تغذیه‌ای و هشدارهای سلامتی را دریافت کنید.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="glassmorphic">
          <CardHeader>
            <CardTitle>اسکن برچسب</CardTitle>
            <CardDescription>یک عکس واضح از برچسب تغذیه‌ای محصول آپلود کنید.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="relative flex justify-center items-center h-64 border-2 border-dashed rounded-lg bg-background/20">
              {preview ? (
                <Image src={preview} alt="پیش‌نمایش برچسب" fill className="object-contain rounded-lg" />
              ) : (
                <div className="text-center text-muted-foreground">
                  <Camera className="mx-auto h-12 w-12" />
                  <p>پیش‌نمایش عکس برچسب</p>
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
          </CardContent>
          <CardFooter>
            <Button onClick={handleAnalysis} disabled={isLoading || !preview} className="w-full glassmorphic">
              {isLoading ? (
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="ml-2 h-4 w-4" />
              )}
              {isLoading ? "در حال تحلیل..." : "تحلیل برچسب"}
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="glassmorphic">
            <CardHeader>
                <CardTitle>نتیجه تحلیل</CardTitle>
                <CardDescription>اینجا چیزی است که هوش مصنوعی روی برچسب پیدا کرد.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 {isLoading && (
                    <div className="flex items-center justify-center h-full min-h-[200px]">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                )}
                {!isLoading && !result && (
                    <div className="flex items-center justify-center h-full min-h-[200px] text-muted-foreground">
                        <p>نتایج اینجا نمایش داده می‌شوند.</p>
                    </div>
                )}
                {result && (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-1">اطلاعات تغذیه‌ای</h3>
                            <p className="text-sm whitespace-pre-wrap">{result.nutritionalInformation}</p>
                        </div>
                         <Alert variant="destructive" className="glassmorphic">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>هشدارهای سلامتی</AlertTitle>
                            <AlertDescription>
                                {result.healthWarnings || "هشدار خاصی شناسایی نشد."}
                            </AlertDescription>
                        </Alert>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
