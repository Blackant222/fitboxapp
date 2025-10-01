
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Users, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

// Mock data
const teams = [
    { id: 'friends-workout', name: 'گروه دوستان', progress: 75, members: 3 },
    { id: 'family-challenge', name: 'چالش خانوادگی', progress: 50, members: 5 },
];

export default function TeamsPage() {
  return (
    <div className="space-y-6">
      <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle className="text-primary">گروه‌های شما</CardTitle>
          <CardDescription>پیشرفت خود را با دوستان و خانواده به اشتراک بگذارید.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full bg-accent text-accent-foreground">
            <Link href="/teams/new">ایجاد گروه جدید</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {teams.map(team => (
           <Link href={`/teams/${team.id}`} key={team.id} className="block">
                <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass hover:bg-white/20 transition-colors duration-300">
                    <CardContent className="p-4 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <Users className="h-8 w-8 text-primary" />
                            <div>
                                <p className="font-semibold">{team.name}</p>
                                <p className="text-sm text-muted-foreground">{team.members} عضو - میانگین {team.progress}%</p>
                            </div>
                        </div>
                        <ChevronLeft className="h-6 w-6 text-muted-foreground" />
                    </CardContent>
                    <CardContent className="px-4 pb-4">
                         <Progress value={team.progress} />
                    </CardContent>
                </Card>
            </Link>
        ))}
      </div>
    </div>
  );
}
