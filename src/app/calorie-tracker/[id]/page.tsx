'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';

// Mock data, in a real app this would be fetched from an API
const mealData = {
  id: '1',
  name: 'ناهار: سالاد مرغ',
  calories: 450,
  nutrients: 'پروتئین: ۳۰ گرم، کربوهیدرات: ۱۵ گرم، چربی: ۲۰ گرم',
  date: '۱۴۰۳/۰۴/۲۰',
  photoUrl: 'https://picsum.photos/seed/salad/600/400',
};

export default function MealEntryPage({ params }: { params: { id: string } }) {
  // Fetch meal data based on params.id
  const meal = mealData;

  return (
    <div className="space-y-8">
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{meal.name}</CardTitle>
              <CardDescription>{meal.date}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon">
                <Edit className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-destructive">
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {meal.photoUrl && (
            <div className="relative h-64 w-full rounded-lg overflow-hidden shadow-soft-inset">
              <Image src={meal.photoUrl} alt={meal.name} layout="fill" objectFit="cover" />
            </div>
          )}
          <Card className="bg-secondary shadow-soft">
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
