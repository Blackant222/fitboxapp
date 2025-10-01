"use client";

import { useState } from "react";
import { Loader2, Sparkles, Utensils } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

type GenerateRecipesOutput = {
  recipes: string[];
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

export default function MealPlannerPage() {
  const [ingredients, setIngredients] = useState("");
  const [preferences, setPreferences] = useState("");
  const [result, setResult] = useState<GenerateRecipesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGeneration = async () => {
    if (!ingredients) {
      toast({
        title: "موادی وارد نشده",
        description: "لطفا موادی که در دسترس دارید را وارد کنید.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const recipesResult = await apiFetch('/ai/generate-recipes', {
        method: 'POST',
        body: JSON.stringify({ ingredients, dietaryPreferences: preferences })
      });
      setResult(recipesResult);
    } catch (error) {
      console.error(error);
      toast({
        title: "ایجاد دستور پخت ناموفق بود",
        description: "امکان ایجاد دستور پخت وجود ندارد. لطفا دوباره تلاش کنید.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">آشپز شخصی رژیمی</h1>
        <p className="text-muted-foreground">
          بر اساس موادی که در خانه دارید، ایده‌های غذای سالم دریافت کنید.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="glassmorphic">
          <CardHeader>
            <CardTitle>آشپزخانه شما</CardTitle>
            <CardDescription>به ما بگویید در یخچال و کابینت چه دارید.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="ingredients" className="text-sm font-medium">مواد اولیه</label>
              <Textarea
                id="ingredients"
                placeholder="مثلا: سینه مرغ، بروکلی، کینوا، سیر"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                rows={4}
                className="bg-background/20"
              />
            </div>
             <div>
              <label htmlFor="preferences" className="text-sm font-medium">ترجیحات غذایی (اختیاری)</label>
              <Input
                id="preferences"
                placeholder="مثلا: گیاهی، بدون گلوتن"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                className="bg-background/20"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGeneration} disabled={isLoading} className="w-full glassmorphic">
              {isLoading ? (
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="ml-2 h-4 w-4" />
              )}
              {isLoading ? "در حال ایجاد..." : "ایجاد دستور پخت"}
            </Button>
          </CardFooter>
        </Card>
        <Card className="glassmorphic">
          <CardHeader>
            <CardTitle>پیشنهادهای دستور پخت</CardTitle>
            <CardDescription>این‌ها غذاهایی هستند که می‌توانید درست کنید:</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center h-48">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {result && result.recipes.length > 0 && (
              <ul className="space-y-2">
                {result.recipes.map((recipe, index) => (
                  <li key={index} className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30 glassmorphic">
                    <Utensils className="h-5 w-5 text-primary" />
                    <span>{recipe}</span>
                  </li>
                ))}
              </ul>
            )}
            {!isLoading && !result && (
              <div className="flex items-center justify-center h-48 text-muted-foreground">
                <p>دستور پخت‌های شما اینجا نمایش داده می‌شوند.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
