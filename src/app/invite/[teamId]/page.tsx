
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Check, X } from 'lucide-react';

// Mock data, in a real app this would be dynamic
const inviteData = {
    teamId: 'friends-workout',
    teamName: 'گروه دوستان',
    inviter: 'علی',
}

export default function InvitePage({ params }: { params: { teamId: string } }) {
    const router = useRouter();
    const { toast } = useToast();

    const handleAccept = () => {
        // Logic to accept invitation
        toast({
            title: "دعوت پذیرفته شد",
            description: `شما به گروه '${inviteData.teamName}' پیوستید.`,
        });
        router.push(`/teams/${params.teamId}`);
    }

    const handleDecline = () => {
        // Logic to decline invitation
        toast({
            title: "دعوت رد شد",
            variant: "destructive"
        });
        router.push('/');
    }

  return (
    <div className="flex items-center justify-center min-h-screen">
        <Card className="text-center p-8 bg-card/60 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>دعوت به گروه</CardTitle>
                <CardDescription>
                    <strong>{inviteData.inviter}</strong> شما را به گروه <strong>{`'${inviteData.teamName}'`}</strong> دعوت کرده است.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className='grid grid-cols-2 gap-4'>
                     <Button onClick={handleAccept} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        <Check className="ml-2 h-4 w-4"/>
                        پذیرش
                    </Button>
                    <Button onClick={handleDecline} variant="destructive" className="w-full">
                        <X className="ml-2 h-4 w-4"/>
                        رد کردن
                    </Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
