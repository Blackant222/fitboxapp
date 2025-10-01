
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Send, UserPlus } from 'lucide-react';
import Link from 'next/link';

// Mock data
const teamData = {
    id: 'friends-workout',
    name: 'گروه دوستان',
    description: 'چالش‌های تناسب اندام با دوستان',
    challenge: { name: 'چالش پلانک گروهی', progress: 70 },
    members: [
        { id: 'ali', name: 'علی', progress: 75, avatar: 'https://picsum.photos/seed/ali/40/40' },
        { id: 'sara', name: 'سارا', progress: 80, avatar: 'https://picsum.photos/seed/sara/40/40' },
        { id: 'maryam', name: 'مریم', progress: 60, avatar: 'https://picsum.photos/seed/maryam/40/40' },
    ],
    messages: [
        { userId: 'sara', text: 'عالی بود، علی!', timestamp: 'دیروز' },
        { userId: 'ali', text: 'ممنون! امروز هم ادامه می‌دیم.', timestamp: 'امروز' },
    ]
};

export default function TeamDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
        <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle>{teamData.name}</CardTitle>
                        <CardDescription>{teamData.description}</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon">
                        <UserPlus className="h-5 w-5 text-accent"/>
                    </Button>
                </div>
            </CardHeader>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className='text-lg'>پیشرفت گروه در چالش</CardTitle>
                <CardDescription>{teamData.challenge.name}</CardDescription>
            </CardHeader>
            <CardContent>
                 <Progress value={teamData.challenge.progress} />
                 <p className="text-xs text-muted-foreground mt-1">میانگین گروه: {teamData.challenge.progress}%</p>
            </CardContent>
        </Card>

         <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className='text-lg'>اعضای گروه</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {teamData.members.map(member => (
                    <div key={member.id} className="flex items-center gap-3">
                        <Image src={member.avatar} alt={member.name} width={40} height={40} className="rounded-full" />
                        <div className="flex-1">
                            <p className="font-semibold">{member.name}</p>
                            <Progress value={member.progress} />
                        </div>
                        <span className="text-sm font-bold text-primary">{member.progress}%</span>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className='text-lg'>گفتگوی گروهی</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="h-48 overflow-y-auto space-y-3 rounded-lg bg-background/20 p-3">
                    {teamData.messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.userId === 'ali' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-2 rounded-lg max-w-[80%] ${msg.userId === 'ali' ? 'bg-accent text-accent-foreground' : 'bg-secondary/30'}`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className="text-xs opacity-70 text-right mt-1">{msg.timestamp}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex gap-2">
                    <Input placeholder="پیام خود را بنویسید..." className="flex-1 bg-background/20"/>
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <Send className="h-4 w-4"/>
                    </Button>
                </div>
            </CardContent>
        </Card>

    </div>
  );
}
