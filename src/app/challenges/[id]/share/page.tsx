'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Twitter, Share } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useData } from '@/hooks/use-data';
import { notFound } from 'next/navigation';

export default function ShareChallengePage({ params }: { params: { id: string } }) {
    const { toast } = useToast();
    const { challenges } = useData();
    const challenge = challenges.find(c => c.id === params.id);

    if (!challenge) {
      return notFound();
    }
    
    const shareText = `من ${challenge.progress} روز از ${challenge.name} را در فیت‌باکس کامل کرده‌ام! #فیت_باکس`;
    
    const handleShare = () => {
        navigator.clipboard.writeText(shareText);
        toast({
            title: "کپی شد!",
            description: "متن اشتراک‌گذاری در کلیپ‌بورد شما کپی شد.",
        });
    }

  return (
    <div className="space-y-8">
        <Card className="text-center p-8 glassmorphic">
            <CardHeader>
                <Trophy className="mx-auto h-20 w-20 text-primary" strokeWidth={1.5}/>
                <CardTitle>اشتراک‌گذاری پیشرفت</CardTitle>
                <CardDescription>به دوستان خود در مورد دستاوردتان بگویید!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 bg-background/20 rounded-lg">
                    <p className="text-foreground">
                       {shareText}
                    </p>
                </div>
                <div className='grid grid-cols-2 gap-4'>
                     <Button className="w-full glassmorphic">
                        <Twitter className="ml-2 h-4 w-4"/>
                        توییتر
                    </Button>
                    <Button onClick={handleShare} variant="secondary" className="w-full glassmorphic">
                        <Share className="ml-2 h-4 w-4"/>
                        کپی کردن متن
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
