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
import { generateRecipesFromIngredients, GenerateRecipesOutput } from "@/ai/flows/generate-recipes-from-ingredients";
import { Input } from "@/components/ui/input";

export default function DietChefPage() {
  const [ingredients, setIngredients] = useState("");
  const [preferences, setPreferences] = useState("");
  const [result, setResult] = useState<GenerateRecipesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGeneration = async () => {
    if (!ingredients) {
      toast({
        title: "No ingredients provided",
        description: "Please list the ingredients you have.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const recipesResult = await generateRecipesFromIngredients({ ingredients, dietaryPreferences: preferences });
      setResult(recipesResult);
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation Failed",
        description: "Could not generate recipes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Personal Diet Chef</h1>
        <p className="text-muted-foreground">
          Get healthy recipe ideas based on what you have at home.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Kitchen</CardTitle>
            <CardDescription>Tell us what's in your fridge and pantry.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="ingredients" className="text-sm font-medium">Ingredients</label>
              <Textarea
                id="ingredients"
                placeholder="e.g., chicken breast, broccoli, quinoa, garlic"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                rows={4}
              />
            </div>
             <div>
              <label htmlFor="preferences" className="text-sm font-medium">Dietary Preferences (optional)</label>
              <Input
                id="preferences"
                placeholder="e.g., vegetarian, gluten-free"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGeneration} disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {isLoading ? "Generating..." : "Generate Recipes"}
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recipe Suggestions</CardTitle>
            <CardDescription>Here's what you can make:</CardDescription>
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
                  <li key={index} className="flex items-center gap-2 p-3 rounded-lg bg-secondary">
                    <Utensils className="h-5 w-5 text-primary" />
                    <span>{recipe}</span>
                  </li>
                ))}
              </ul>
            )}
            {!isLoading && !result && (
              <div className="flex items-center justify-center h-48 text-muted-foreground">
                <p>Your recipes will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
