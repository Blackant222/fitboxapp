
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Award, Flame, Users, Star, Loader2, Sparkles } from 'lucide-react';
import Confetti from 'react-confetti';
import Image from 'next/image';
import { useData } from '@/hooks/use-data';
import { recommendChallenges, RecommendChallengesOutput } from '@/ai/flows/recommend-challenges';
import { useToast } from '@/hooks/use-toast';

export default function FitnessChallengesPage() {
  const [showConfetti, setShowConfetti] = useState(false);
  const { user, challenges, updateChallenge, addChallenge } = useData();
  const [recommended, setRecommended] = useState<RecommendChallengesOutput['challenges']>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchRecommendations = async () => {
    if (!user.onboarded || recommended.length > 0) return;
    setIsLoading(true);
    try {
        const result = await recommendChallenges({
            bmi: user.bmi,
            fitnessLevel: user.fitnessLevel,
            goals: user.goals,
        });
        setRecommended(result.challenges);
    } catch (error) {
        console.error("Failed to fetch recommended challenges:", error);
        toast({ title: "خطا", description: "امکان دریافت چالش‌های پیشنهادی وجود ندارد.", variant: "destructive" });
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [user]);

  const handleTaskComplete = (challengeId: string) => {
    const challenge = challenges.find(c => c.id === challengeId);
    if(challenge && challenge.progress < challenge.totalDays) {
      updateChallenge(challengeId, { progress: challenge.progress + 1 });
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      toast({ title: "عالی بود!", description: `یک روز دیگر از چالش ${challenge.name} را با موفقیت به پایان رساندید.` });
    }
  };

  const handleStartChallenge = (rec: RecommendChallengesOutput['challenges'][0]) => {
     const newChallenge = {
        id: `challenge-${crypto.randomUUID()}`,
        name: rec.name,
        description: `چالش ${rec.difficulty} برای ${rec.tasks.length} روز.`,
        difficulty: rec.difficulty,
        progress: 0,
        totalDays: rec.tasks.length,
        dailyTask: rec.tasks[0]?.task || "شروع کنید!",
     };
     addChallenge(newChallenge);
     toast({ title: "چالش جدید شروع شد!", description: `چالش ${rec.name} به لیست شما اضافه شد.` });
  }

  const getDifficultyClass = (difficulty: string) => {
    switch (difficulty) {
        case 'easy': return 'bg-green-500/80';
        case 'medium': return 'bg-orange-500/80';
        case 'hard': return 'bg-red-500/80';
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
                    <Button onClick={() => handleTaskComplete(challenge.id)} size="sm" className="flex-1 glassmorphic" disabled={challenge.progress === challenge.totalDays}>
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
            {isLoading && (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className='mr-2'>در حال یافتن چالش مناسب...</p>
              </div>
            )}
            {!isLoading && recommended.length === 0 && (
                <Button onClick={fetchRecommendations} className='w-full glassmorphic'>
                    <Sparkles className="ml-2 h-4 w-4"/>
                    دریافت پیشنهاد چالش با هوش مصنوعی
                </Button>
            )}
            {recommended.map(challenge => (
                <Card key={challenge.name} className="glassmorphic">
                    <div className="relative h-32 w-full">
                        <Image src={`https://picsum.photos/seed/${challenge.name.replace(/\s/g, '-')}/400/200`} alt={challenge.name} fill className="object-cover rounded-t-lg"/>
                        <Badge className={`absolute top-2 left-2 text-white ${getDifficultyClass(challenge.difficulty)}`}>
                            {challenge.difficulty}
                        </Badge>
                    </div>
                     <CardHeader>
                        <CardTitle className="text-base text-foreground/80">{challenge.name}</CardTitle>
                        <CardDescription>چالش {challenge.tasks.length} روزه با وظایف روزانه.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={() => handleStartChallenge(challenge)} className="w-full glassmorphic">
                            شروع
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
                    {user.teams.length > 0 ? user.teams.map((group) => (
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
                    )) : (
                        <p className="text-center text-muted-foreground py-4">در گروهی عضو نیستید.</p>
                    )}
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
