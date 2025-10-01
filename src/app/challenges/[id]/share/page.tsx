'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Twitter, Share } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data
const shareData = {
    challengeName: "چالش ۳۰ روزه پلانک",
    progress: "۱۰ روز"
}

export default function ShareChallengePage({ params }: { params: { id: string } }) {
    const { toast } = useToast();
    
    const handleShare = () => {
        const text = `من ${shareData.progress} از ${shareData.challengeName} را در فیت‌باکس کامل کرده‌ام! #فیت_باکس`;
        navigator.clipboard.writeText(text);
        toast({
            title: "کپی شد!",
            description: "متن اشتراک‌گذاری در کلیپ‌بورد شما کپی شد.",
        });
    }

  return (
    <div className="space-y-8">
        <Card className="text-center p-8 bg-card/60 backdrop-blur-sm">
            <CardHeader>
                <Trophy className="mx-auto h-20 w-20 text-primary" strokeWidth={1.5}/>
                <CardTitle>اشتراک‌گذاری پیشرفت</CardTitle>
                <CardDescription>به دوستان خود در مورد دستاوردتان بگویید!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 bg-background/20 rounded-lg">
                    <p className="text-foreground">
                        من {shareData.progress} از {shareData.challengeName} را در فیت‌باکس کامل کرده‌ام! #فیت_باکس
                    </p>
                </div>
                <div className='grid grid-cols-2 gap-4'>
                     <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        <Twitter className="ml-2 h-4 w-4"/>
                        توییتر
                    </Button>
                    <Button onClick={handleShare} variant="secondary" className="w-full">
                        <Share className="ml-2 h-4 w-4"/>
                        کپی کردن متن
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
