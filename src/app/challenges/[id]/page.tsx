"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useData } from '@/hooks/use-data';
import { notFound } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function ChallengeDetailPage({ params }: { params: { id: string } }) {
  const { challenges, updateChallenge } = useData();
  const { toast } = useToast();
  const challenge = challenges.find(c => c.id === params.id);
  const [isCompletedToday, setIsCompletedToday] = useState(false);

  if (!challenge) {
    return notFound();
  }

  const handleComplete = () => {
    if (challenge.progress < challenge.totalDays) {
      updateChallenge(challenge.id, { progress: challenge.progress + 1 });
      setIsCompletedToday(true);
      toast({
        title: "آفرین!",
        description: `روز ${challenge.progress + 1} با موفقیت انجام شد.`
      });
    }
  };

  const progressPercentage = (challenge.progress / challenge.totalDays) * 100;

  return (
    <div className="space-y-8">
      <Card className="glassmorphic">
        <CardHeader>
            <div className='flex justify-between items-center'>
                <CardTitle>{challenge.name}</CardTitle>
                <Link href={`/challenges/${params.id}/share`}>
                    <Button variant="ghost" size="icon" className="glassmorphic">
                        <Share2 className="h-5 w-5 text-secondary"/>
                    </Button>
                </Link>
            </div>
          <div className="pt-2">
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-muted/50">
              <div className="h-full bg-accent transition-all" style={{ width: `${progressPercentage}%` }} />
            </div>
            <p className="text-sm text-muted-foreground mt-1 text-left">
              روز {challenge.progress} از {challenge.totalDays} ({Math.round(progressPercentage)}٪)
            </p>
          </div>
        </CardHeader>
        <CardContent className="text-center space-y-6 p-8">
          <div>
            <p className="text-muted-foreground">وظیفه امروز</p>
            <p className="text-3xl font-bold">{challenge.dailyTask}</p>
          </div>
          <Button 
            size="lg" 
            className="w-full glassmorphic"
            onClick={handleComplete}
            disabled={isCompletedToday}
          >
            {isCompletedToday ? <Check className="ml-2 h-5 w-5"/> : null}
            {isCompletedToday ? 'انجام شد!' : 'علامت زدن به عنوان انجام شده'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
