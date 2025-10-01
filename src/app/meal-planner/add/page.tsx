"use client";

import { useState } from "react";
import { Loader2, Sparkles, Utensils, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { suggestRecipes, RecipeSuggestionOutput } from "@/ai/flows/recipe-suggestion-based-on-ingredients";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function AddIngredientsPage() {
  const [ingredients, setIngredients] = useState("");
  const [preferences, setPreferences] = useState("");
  const [result, setResult] = useState<RecipeSuggestionOutput | null>(null);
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
      const recipesResult = await suggestRecipes({ ingredients, dietaryPreferences: preferences });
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
      <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>ایجاد دستور پخت</CardTitle>
          <CardDescription>مواد اولیه و ترجیحات خود را وارد کنید تا هوش مصنوعی برایتان دستور پخت پیشنهاد دهد.</CardDescription>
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
          <Button onClick={handleGeneration} disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isLoading ? (
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="ml-2 h-4 w-4" />
            )}
            {isLoading ? "در حال ایجاد..." : "ایجاد دستور پخت"}
          </Button>
        </CardContent>
      </Card>
      
      {(isLoading || result) && (
        <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
            <CardHeader>
                <CardTitle>دستور پخت‌های پیشنهادی</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading && (
                <div className="flex items-center justify-center h-24">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
                )}
                {result && result.recipes.length > 0 && (
                <ul className="space-y-2">
                    {result.recipes.map((recipe, index) => (
                    <li key={index} className="flex items-center justify-between gap-2 p-3 rounded-lg bg-secondary/30">
                        <div className="flex items-center gap-2">
                            <Utensils className="h-5 w-5 text-primary" />
                            <Link href={`/meal-planner/recipe-${index}`} className="hover:underline">
                                <span>{recipe}</span>
                            </Link>
                        </div>
                         <Button size="sm" variant="ghost">
                            <Save className="h-4 w-4"/>
                        </Button>
                    </li>
                    ))}
                </ul>
                )}
                {!isLoading && !result && (
                <div className="flex items-center justify-center h-24 text-muted-foreground">
                    <p>دستور پخت‌ها اینجا نمایش داده می‌شوند.</p>
                </div>
                )}
            </CardContent>
        </Card>
      )}
    </div>
  );
}
