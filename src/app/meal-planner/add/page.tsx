"use client";

import { useState } from "react";
import { Loader2, Sparkles, Utensils, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { useData } from "@/hooks/use-data";
import type { Recipe } from "@/lib/types";
import type { GenerateRecipesOutput } from "@/app/api/generate-recipes-from-ingredients/route";

export default function AddIngredientsPage() {
  const [ingredients, setIngredients] = useState("");
  const [preferences, setPreferences] = useState("");
  const [suggestedRecipes, setSuggestedRecipes] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { addRecipe } = useData();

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
    setSuggestedRecipes(null);

    try {
        const response = await fetch('/api/generate-recipes-from-ingredients', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ingredients, dietaryPreferences: preferences }),
        });
        if (!response.ok) throw new Error('Network response was not ok.');
        const { recipes }: GenerateRecipesOutput = await response.json();
        setSuggestedRecipes(recipes);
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

  const handleSaveRecipe = (recipeName: string) => {
    // In a real app, you'd probably fetch full recipe details here
    const newRecipe: Omit<Recipe, 'id'> = {
        name: recipeName,
        ingredients: ingredients.split(','),
        instructions: "دستور پخت توسط هوش مصنوعی ایجاد شده است.",
        nutrients: "اطلاعات تغذیه‌ای توسط هوش مصنوعی تخمین زده شده است.",
    };
    addRecipe(newRecipe);
    toast({
        title: "ذخیره شد!",
        description: `"${recipeName}" به کتاب دستور پخت شما اضافه شد.`
    });
  }

  return (
    <div className="space-y-8">
      <Card className="glassmorphic">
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
          <Button onClick={handleGeneration} disabled={isLoading} className="w-full glassmorphic">
            {isLoading ? (
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="ml-2 h-4 w-4" />
            )}
            {isLoading ? "در حال ایجاد..." : "ایجاد دستور پخت"}
          </Button>
        </CardContent>
      </Card>
      
      {(isLoading || suggestedRecipes) && (
        <Card className="glassmorphic">
            <CardHeader>
                <CardTitle>دستور پخت‌های پیشنهادی</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading && (
                <div className="flex items-center justify-center h-24">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
                )}
                {suggestedRecipes && suggestedRecipes.length > 0 && (
                <ul className="space-y-2">
                    {suggestedRecipes.map((recipe, index) => (
                    <li key={index} className="flex items-center justify-between gap-2 p-3 rounded-lg bg-secondary/30 glassmorphic">
                        <div className="flex items-center gap-2">
                            <Utensils className="h-5 w-5 text-primary" />
                            {/* In a real app, clicking this would fetch details before viewing */}
                            <span className="hover:underline cursor-pointer">{recipe}</span>
                        </div>
                         <Button size="sm" variant="ghost" className="glassmorphic" onClick={() => handleSaveRecipe(recipe)}>
                            <Save className="h-4 w-4"/>
                        </Button>
                    </li>
                    ))}
                </ul>
                )}
                {!isLoading && !suggestedRecipes && (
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
