
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

const activeChallenges = [
    { id: 'plank', name: "چالش پلانک ۳۰ روزه", progress: 16, description: "روز ۵ از ۳۰" },
    { id: 'squat', name: "چالش اسکوات ۳۰ روزه", progress: 6, description: "روز ۲ از ۳۰" },
];

const availableChallenges = [
    { id: 'running', name: "چالش دویدن", description: "قدرت هوازی خود را افزایش دهید." },
];

export default function FitnessChallengesPage() {
  return (
    <div className="space-y-6">
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-primary">چالش‌های ورزشی</CardTitle>
        </CardHeader>
        <CardContent>
            <Button asChild className="w-full bg-accent text-accent-foreground">
                <Link href="/challenges/new">شروع چالش جدید</Link>
            </Button>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        <div>
            <h2 className="text-lg font-bold mb-2">چالش‌های فعال</h2>
            <div className="space-y-4">
                {activeChallenges.map(challenge => (
                     <Link href={`/challenges/${challenge.id}`} key={challenge.id} className="block">
                        <Card className="shadow-soft hover:bg-secondary/50">
                            <CardHeader>
                                <CardTitle className="text-base">{challenge.name}</CardTitle>
                                <CardDescription>{challenge.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Progress value={challenge.progress} />
                            </CardContent>
                        </Card>
                     </Link>
                ))}
            </div>
        </div>

         <div>
            <h2 className="text-lg font-bold mb-2">چالش‌های موجود</h2>
            <div className="space-y-4">
                {availableChallenges.map(challenge => (
                    <Card key={challenge.id} className="shadow-soft">
                         <CardHeader>
                            <CardTitle className="text-base">{challenge.name}</CardTitle>
                            <CardDescription>{challenge.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild className="w-full bg-accent text-accent-foreground">
                                <Link href={`/challenges/${challenge.id}`}>شروع</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
                 <Card className="shadow-soft">
                    <CardHeader>
                        <CardTitle className="text-base">چالش ترک شکر ۲۱ روزه</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Button asChild className="w-full bg-accent text-accent-foreground">
                            <Link href="/sugar-detox">شروع</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>

       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="grid grid-cols-1 gap-4">
                <Button asChild variant="outline">
                    <Link href="/challenges/new">چالش جدید</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/sugar-detox">ترک شکر</Link>
                </Button>
            </div>
       </div>

    </div>
  );
}
