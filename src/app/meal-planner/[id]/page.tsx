'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useData } from '@/hooks/use-data';
import { notFound, useRouter } from 'next/navigation';

export default function RecipePage({ params }: { params: { id: string } }) {
  const { recipes, mealPlans, addRecipeToPlan, removeRecipe } = useData();
  const recipe = recipes.find(r => r.id === params.id);
  const { toast } = useToast();
  const router = useRouter();

  if (!recipe) {
    return notFound();
  }

  const handleAddToPlan = () => {
    // For simplicity, adding to the first plan. A real app would let you choose.
    if (mealPlans.length > 0) {
      addRecipeToPlan(mealPlans[0].id, recipe.id);
      toast({
          title: "به برنامه اضافه شد",
          description: `${recipe.name} به برنامه غذایی شما اضافه شد.`
      });
    } else {
       toast({
          title: "برنامه‌ای یافت نشد",
          description: `لطفا ابتدا یک برنامه غذایی بسازید.`,
          variant: 'destructive'
      });
    }
  }

  const handleDelete = () => {
    removeRecipe(recipe.id);
    toast({
        title: "دستور پخت حذف شد",
        description: `${recipe.name} از لیست شما حذف شد.`,
        variant: 'destructive'
    });
    router.push('/meal-planner');
  }

  return (
    <div className="space-y-8">
      <Card className="glassmorphic">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{recipe.name}</CardTitle>
              <CardDescription>{recipe.nutrients}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-destructive glassmorphic" onClick={handleDelete}>
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2 text-foreground">مواد لازم</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              {recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-foreground">دستور پخت</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{recipe.instructions}</p>
          </div>
           <Button onClick={handleAddToPlan} className="w-full glassmorphic">
             <PlusCircle className="ml-2 h-4 w-4" />
             اضافه به برنامه
           </Button>
        </CardContent>
      </Card>
    </div>
  );
}
