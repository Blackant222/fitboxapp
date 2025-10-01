'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Award, Flame, Users, Star } from 'lucide-react';
import Confetti from 'react-confetti';
import Image from 'next/image';
import { useData } from '@/hooks/use-data';

// This would come from a static config or an API in a real app
const recommendedChallenges = [
  { id: 'running', name: 'چالش دویدن برای استقامت', description: 'قدرت هوازی خود را افزایش دهید.', difficulty: 'متوسط', image: 'https://picsum.photos/seed/running/400/200' },
  { id: 'yoga', name: 'چالش یوگا برای آرامش', description: 'انعطاف و آرامش ذهن را بهبود ببخشید.', difficulty: 'آسان', image: 'https://picsum.photos/seed/yoga/400/200' },
];

const groupProgress = [
    { id: 'friends', name: 'گروه دوستان', progress: 75 },
]

export default function FitnessChallengesPage() {
  const [showConfetti, setShowConfetti] = useState(false);
  const { user, challenges, updateChallenge } = useData();

  const handleTaskComplete = (challengeId: string) => {
    setShowConfetti(true);
    const challenge = challenges.find(c => c.id === challengeId);
    if(challenge && challenge.progress < challenge.totalDays) {
      updateChallenge(challengeId, { progress: challenge.progress + 1 });
    }
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const getDifficultyClass = (difficulty: string) => {
    switch (difficulty) {
        case 'آسان': return 'bg-green-500/80';
        case 'متوسط': return 'bg-orange-500/80';
        case 'سخت': return 'bg-red-500/80';
        default: return 'bg-secondary/80';
    }
  }

  return (
    <div className="space-y-6">
      {showConfetti && <Confetti recycle={false} onConfettiComplete={() => setShowConfetti(false)} />}
      <Card className="glassmorphic">
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-primary">چالش‌های شما</CardTitle>
            <CardDescription>{user.name}، آماده‌اید برای یک چالش جدید؟</CardDescription>
          </div>
          <Link href="/teams">
            <Button variant="ghost" size="icon" className="glassmorphic">
                <Award className="h-6 w-6 text-secondary" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full glassmorphic">
            <Link href="/challenges/new">شروع چالش جدید</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-bold mb-2">چالش‌های فعال</h2>
          <div className="space-y-4">
            {challenges.length > 0 ? challenges.map((challenge) => (
              <Card key={challenge.id} className="glassmorphic overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-base text-foreground/80">{challenge.name}</CardTitle>
                    <Badge variant="outline" className="border-primary text-primary">
                        <Star className="ml-1 h-3 w-3" />
                        روز {challenge.progress}
                    </Badge>
                  </div>
                  <CardDescription>{challenge.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={(challenge.progress / challenge.totalDays) * 100} />
                  <div className='flex gap-2'>
                    <Button onClick={() => handleTaskComplete(challenge.id)} size="sm" className="flex-1 glassmorphic">
                      انجام شد: {challenge.dailyTask}
                    </Button>
                     <Button size="sm" variant="outline" asChild className="flex-1 glassmorphic">
                        <Link href={`/challenges/${challenge.id}`}>مشاهده</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )) : <p className="text-center text-muted-foreground py-4">چالشی فعال نیست.</p>}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">چالش‌های پیشنهادی برای شما</h2>
           <div className="space-y-4">
            {recommendedChallenges.map(challenge => (
                <Card key={challenge.id} className="glassmorphic">
                    <div className="relative h-32 w-full">
                        <Image src={challenge.image} alt={challenge.name} fill className="object-cover rounded-t-lg"/>
                        <Badge className={`absolute top-2 left-2 text-white ${getDifficultyClass(challenge.difficulty)}`}>
                            {challenge.difficulty}
                        </Badge>
                    </div>
                     <CardHeader>
                        <CardTitle className="text-base text-foreground/80">{challenge.name}</CardTitle>
                        <CardDescription>{challenge.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild className="w-full glassmorphic">
                            <Link href={`/challenges/${challenge.id}`}>شروع</Link>
                        </Button>
                    </CardContent>
                </Card>
            ))}
            </div>
        </div>
        
         <div>
          <h2 className="text-lg font-bold mb-2">پیشرفت گروه</h2>
            <Card className="glassmorphic">
                <CardContent className="p-4 space-y-3">
                    {groupProgress.map((group) => (
                        <div key={group.id} className="flex items-center gap-3">
                           <Users className="h-8 w-8 text-primary"/>
                            <div className="flex-1">
                                <p className="font-semibold text-foreground/80">{group.name}</p>
                                <Progress value={group.progress} />
                            </div>
                            <Button asChild variant="link" className="p-0 text-secondary">
                                <Link href="/teams">مشاهده گروه‌ها</Link>
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>

        <div>
            <h2 className="text-lg font-bold mb-2">نکته انگیزشی</h2>
            <Card className="bg-primary/10 border-primary/20 glassmorphic">
                <CardContent className="p-4 flex items-center gap-3">
                    <Flame className="h-8 w-8 text-accent" />
                    <p className="text-primary font-semibold">۵ روز مداومت عالیه! ادامه بدید تا به هدف برسید!</p>
                </CardContent>
            </Card>
        </div>

      </div>

      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button asChild variant="outline" className="glassmorphic">
            <Link href="/challenges/new">چالش جدید</Link>
          </Button>
          <Button asChild variant="outline" className="glassmorphic">
            <Link href="/teams">گروه‌ها</Link>
          </Button>
           <Button asChild variant="outline" className="glassmorphic">
            <Link href="/challenges/history">تاریخچه چالش‌ها</Link>
          </Button>
           <Button asChild variant="outline" className="glassmorphic">
            <Link href="/challenges/plank/share">اشتراک‌گذاری</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
