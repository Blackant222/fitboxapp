"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Share2 } from 'lucide-react';
import Link from 'next/link';

// Mock data, in a real app this would be fetched
const challengeDetails = {
    id: 'plank',
    name: "چالش ۳۰ روزه پلانک",
    progress: 10, // 10 days completed
    dailyTask: "پلانک به مدت ۱ دقیقه"
}

export default function ChallengeDetailPage({ params }: { params: { id: string } }) {
  const [isCompleted, setIsCompleted] = useState(false);
  const progressPercentage = (challengeDetails.progress / 30) * 100;

  return (
    <div className="space-y-8">
      <Card className="shadow-soft">
        <CardHeader>
            <div className='flex justify-between items-center'>
                <CardTitle>{challengeDetails.name}</CardTitle>
                <Link href={`/challenges/${params.id}/share`}>
                    <Button variant="ghost" size="icon">
                        <Share2 className="h-5 w-5 text-accent"/>
                    </Button>
                </Link>
            </div>
          <div className="pt-2">
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary shadow-soft-inset">
              <div className="h-full bg-primary transition-all" style={{ width: `${progressPercentage}%` }} />
            </div>
            <p className="text-sm text-muted-foreground mt-1 text-left">
              روز {challengeDetails.progress} از ۳۰ ({Math.round(progressPercentage)}٪)
            </p>
          </div>
        </CardHeader>
        <CardContent className="text-center space-y-6 p-8">
          <div>
            <p className="text-muted-foreground">وظیفه امروز</p>
            <p className="text-3xl font-bold">{challengeDetails.dailyTask}</p>
          </div>
          <Button 
            size="lg" 
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => setIsCompleted(true)}
            disabled={isCompleted}
          >
            {isCompleted ? <Check className="ml-2 h-5 w-5"/> : null}
            {isCompleted ? 'انجام شد!' : 'علامت زدن به عنوان انجام شده'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
