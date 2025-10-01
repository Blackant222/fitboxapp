"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import Link from "next/link";

const mockHistory = [
    { id: '1', name: "ناهار: سالاد مرغ", calories: 450, date: "۱۴۰۳/۰۴/۲۰" },
    { id: '2', name: "صبحانه: املت", calories: 300, date: "۱۴۰۳/۰۴/۲۰" },
    { id: '3', name: "شام: ماهی قزل‌آلا", calories: 600, date: "۱۴۰۳/۰۴/۱۹" },
    { id: '4', name: "میان‌وعده: سیب", calories: 95, date: "۱۴۰۳/۰۴/۱۹" },
];


export default function MealHistoryPage() {
  return (
    <div className="space-y-8">
      <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
        <CardHeader className="flex-row items-center justify-between">
            <div>
                <CardTitle>تاریخچه وعده‌ها</CardTitle>
                <CardDescription>وعده‌های غذایی ثبت‌شده خود را مرور کنید.</CardDescription>
            </div>
            <Button variant="ghost" size="icon">
                <Filter className="h-5 w-5"/>
            </Button>
        </CardHeader>
        <CardContent className="space-y-4">
            {mockHistory.map(meal => (
                 <Link href={`/calorie-tracker/${meal.id}`} key={meal.id} className="block">
                    <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass hover:bg-white/20 transition-colors duration-300">
                        <CardContent className="p-4 flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{meal.name}</p>
                                <p className="text-sm text-muted-foreground">{meal.date}</p>
                            </div>
                            <p className="font-bold text-primary">{meal.calories} kcal</p>
                        </CardContent>
                    </Card>
                 </Link>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
