'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useData } from '@/hooks/use-data';
import { Button } from '@/components/ui/button';
import { generateShoppingList, GenerateShoppingListInput } from '@/ai/flows/generate-shopping-list';
import { Loader2, Sparkles } from 'lucide-react';

export default function ShoppingListPage() {
  const { recipes, user } = useData();
  const [items, setItems] = useState<{ id: string; name: string; checked: boolean }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Derive the shopping list from the recipes in the meal plan
  const generateList = async () => {
    setIsLoading(true);
    // For simplicity, we'll use all saved recipes. A real app would use recipes from a selected meal plan.
    if (recipes.length === 0) {
      setItems([]);
      setIsLoading(false);
      return;
    }

    const recipeInputs = recipes.map(r => ({ name: r.name, ingredients: r.ingredients }));
    const input: GenerateShoppingListInput = { 
      recipes: recipeInputs,
      dietaryPreferences: [user.diet]
    };

    try {
      const result = await generateShoppingList(input);
      setItems(result.items.map((item, index) => ({
        id: `item-${index}`,
        name: item,
        checked: false,
      })));
    } catch (error) {
      console.error("Failed to generate shopping list:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    generateList();
  }, [recipes, user]);


  const handleToggle = (id: string) => {
    setItems(
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <div className="space-y-8">
      <Card className="glassmorphic">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>لیست خرید</CardTitle>
              <CardDescription>بر اساس دستورپخت‌های شما ایجاد شده است.</CardDescription>
            </div>
            <Button size="icon" variant="ghost" onClick={generateList} disabled={isLoading} className="glassmorphic">
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5 text-accent"/>}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading && (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="mr-2">در حال ایجاد لیست...</p>
            </div>
          )}
          {!isLoading && items.length === 0 && (
            <p className="text-muted-foreground text-center py-8">
              برای ایجاد لیست خرید، ابتدا چند دستورپخت ذخیره کنید.
            </p>
          )}
          {!isLoading && items.length > 0 && items.map(item => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-lg p-3 bg-secondary/10 glassmorphic transition-colors"
            >
              <Checkbox
                id={item.id}
                checked={item.checked}
                onCheckedChange={() => handleToggle(item.id)}
              />
              <Label
                htmlFor={item.id}
                className={cn('flex-1 cursor-pointer', item.checked && 'line-through text-muted-foreground')}
              >
                {item.name}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
