'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Send, UserPlus } from 'lucide-react';
import { useData } from '@/hooks/use-data';
import { notFound } from 'next/navigation';

export default function TeamDetailPage({ params }: { params: { id: string } }) {
  const { teams } = useData();
  const team = teams.find(t => t.id === params.id);

  if (!team) {
    return notFound();
  }

  // Calculate average progress for the team
  const teamChallengeProgress = team.members.reduce((acc, member) => acc + member.progress, 0) / team.members.length;

  return (
    <div className="space-y-6">
        <Card className="glassmorphic">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle>{team.name}</CardTitle>
                        <CardDescription>{team.description}</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" className="glassmorphic">
                        <UserPlus className="h-5 w-5 text-accent"/>
                    </Button>
                </div>
            </CardHeader>
        </Card>

        <Card className="glassmorphic">
            <CardHeader>
                <CardTitle className='text-lg'>پیشرفت گروه در چالش</CardTitle>
                <CardDescription>{team.challengeName}</CardDescription>
            </CardHeader>
            <CardContent>
                 <Progress value={teamChallengeProgress} />
                 <p className="text-xs text-muted-foreground mt-1">میانگین گروه: {Math.round(teamChallengeProgress)}%</p>
            </CardContent>
        </Card>

         <Card className="glassmorphic">
            <CardHeader>
                <CardTitle className='text-lg'>اعضای گروه</CardTitle>
            </Header>
            <CardContent className="space-y-4">
                {team.members.map(member => (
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

        <Card className="glassmorphic">
            <CardHeader>
                <CardTitle className='text-lg'>گفتگوی گروهی</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="h-48 overflow-y-auto space-y-3 rounded-lg bg-background/20 p-3">
                    {team.messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.userId === 'user1' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-2 rounded-lg max-w-[80%] ${msg.userId === 'user1' ? 'bg-accent text-accent-foreground' : 'bg-secondary/30'}`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className="text-xs opacity-70 text-right mt-1">{msg.timestamp}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex gap-2">
                    <Input placeholder="پیام خود را بنویسید..." className="flex-1 bg-background/20"/>
                    <Button className="glassmorphic">
                        <Send className="h-4 w-4"/>
                    </Button>
                </div>
            </CardContent>
        </Card>

    </div>
  );
}
