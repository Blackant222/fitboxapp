"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Filter, Utensils } from "lucide-react";
import Link from "next/link";
import { useData } from "@/hooks/use-data";

export default function MealHistoryPage() {
  const { meals } = useData();

  const groupedMeals = meals.reduce((acc, meal) => {
    const date = new Date(meal.date).toLocaleDateString('fa-IR');
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(meal);
    return acc;
  }, {} as Record<string, typeof meals>);

  const sortedDates = Object.keys(groupedMeals).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  return (
    <div className="space-y-8">
      <Card className="glassmorphic">
        <CardHeader className="flex-row items-center justify-between">
            <div>
                <CardTitle>تاریخچه وعده‌ها</CardTitle>
                <CardDescription>وعده‌های غذایی ثبت‌شده خود را مرور کنید.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="glassmorphic">
                <Filter className="h-5 w-5"/>
            </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {meals.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">هیچ وعده‌ای ثبت نشده است.</p>
          ) : (
            sortedDates.map(date => (
              <div key={date}>
                <h3 className="font-bold my-4">{date}</h3>
                <div className="space-y-2">
                  {groupedMeals[date].map(meal => (
                    <Link href={`/calorie-tracker/${meal.id}`} key={meal.id} className="block">
                      <Card className="glassmorphic hover:bg-primary/10 transition-colors duration-300">
                          <CardContent className="p-4 flex justify-between items-center">
                              <div>
                                  <p className="font-semibold">{meal.name}</p>
                                  <p className="text-sm text-muted-foreground">{new Date(meal.date).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}</p>
                              </div>
                              <p className="font-bold text-primary">{meal.calories} kcal</p>
                          </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
