'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data, in a real app this would be fetched
const recipeData = {
  id: 'recipe-0',
  name: 'سالاد مرغ و کینوا',
  ingredients: [
    '۲۰۰ گرم سینه مرغ',
    '۱ پیمانه کینوا پخته',
    '۱ عدد خیار',
    '۱ عدد گوجه فرنگی',
    '۱/۴ پیمانه پیاز قرمز',
    'سس لیمو و روغن زیتون',
  ],
  instructions: 'مرغ پخته را خرد کنید. کینوا، سبزیجات خرد شده و مرغ را مخلوط کنید. سس را اضافه کرده و سرو کنید.',
  nutrients: 'کالری: ۴۵۰، پروتئین: ۴۰ گرم، کربوهیدrat: ۳۰ گرم، چربی: ۲۰ گرم',
};

export default function RecipePage({ params }: { params: { id: string } }) {
  // Fetch recipe based on params.id
  const recipe = recipeData;
  const { toast } = useToast();

  const handleAddToPlan = () => {
    toast({
        title: "به برنامه اضافه شد",
        description: `${recipe.name} به برنامه غذایی شما اضافه شد.`
    })
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{recipe.name}</CardTitle>
              <CardDescription>{recipe.nutrients}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-destructive">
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
           <Button onClick={handleAddToPlan} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
             <PlusCircle className="ml-2 h-4 w-4" />
             اضافه به برنامه
           </Button>
        </CardContent>
      </Card>
    </div>
  );
}
