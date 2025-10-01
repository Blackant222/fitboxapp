'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Filter, ChevronLeft } from 'lucide-react';

const mockRoutines = [
  { id: 'neck-stretch', name: "کشش گردن", duration: "۲ دقیقه", bodyPart: "گردن" },
  { id: 'back-relief', name: "آرام‌سازی کمر", duration: "۵ دقیقه", bodyPart: "کمر" },
  { id: 'wrist-care', name: "مراقبت از مچ", duration: "۱ دقیقه", bodyPart: "دست" },
  { id: 'eye-exercise', name: "ورزش چشم", duration: "۱ دقیقه", bodyPart: "چشم" },
];

export default function OfficeWorkoutPage() {
  return (
    <div className="space-y-8">
      <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
        <CardHeader className="flex-row items-center justify-between">
            <div>
                <CardTitle>تمرینات پشت میز</CardTitle>
                <CardDescription>تمرینات کوتاه برای رفع خستگی در محیط کار.</CardDescription>
            </div>
            <Button variant="ghost" size="icon">
                <Filter className="h-5 w-5"/>
            </Button>
        </CardHeader>
        <CardContent className="space-y-4">
            {mockRoutines.map(routine => (
                 <Link href={`/office-workout/${routine.id}`} key={routine.id} className="block">
                    <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass hover:bg-white/20 transition-colors duration-300">
                        <CardContent className="p-4 flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{routine.name}</p>
                                <p className="text-sm text-muted-foreground">{routine.duration} - {routine.bodyPart}</p>
                            </div>
                            <ChevronLeft className="h-6 w-6 text-muted-foreground" />
                        </CardContent>
                    </Card>
                 </Link>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
