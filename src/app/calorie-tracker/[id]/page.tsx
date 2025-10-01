'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useData } from '@/hooks/use-data';
import { notFound, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function MealEntryPage({ params }: { params: { id: string } }) {
  const { meals, removeMeal } = useData();
  const router = useRouter();
  const { toast } = useToast();
  const meal = meals.find(m => m.id === params.id);

  if (!meal) {
    return notFound();
  }

  const handleDelete = () => {
    removeMeal(params.id);
    toast({
      title: 'وعده غذایی حذف شد',
      description: `"${meal.name}" از تاریخچه شما پاک شد.`,
      variant: 'destructive',
    });
    router.push('/calorie-tracker/history');
  };

  return (
    <div className="space-y-8">
      <Card className="glassmorphic">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{meal.name}</CardTitle>
              <CardDescription>{new Date(meal.date).toLocaleDateString('fa-IR')}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className='glassmorphic'>
                <Edit className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-destructive glassmorphic" onClick={handleDelete}>
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {meal.photoUrl && (
            <div className="relative h-64 w-full rounded-lg overflow-hidden shadow-inner">
              <Image src={meal.photoUrl} alt={meal.name} layout="fill" objectFit="cover" />
            </div>
          )}
          <Card className="bg-secondary/20 glassmorphic">
            <CardContent className="p-4 space-y-2">
              <div>
                <p className="text-sm font-semibold text-muted-foreground">کالری</p>
                <p className="text-2xl font-bold text-primary">{meal.calories} kcal</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-muted-foreground">مواد مغذی</p>
                <p className="text-sm">{meal.nutrients}</p>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
