'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Users, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useData } from '@/hooks/use-data';

export default function TeamsPage() {
  const { teams } = useData();

  return (
    <div className="space-y-6">
      <Card className="glassmorphic">
        <CardHeader>
          <CardTitle className="text-primary">گروه‌های شما</CardTitle>
          <CardDescription>پیشرفت خود را با دوستان و خانواده به اشتراک بگذارید.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full glassmorphic">
            <Link href="/teams/new">ایجاد گروه جدید</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {teams.length > 0 ? teams.map(team => {
          const teamProgress = team.members.reduce((acc, m) => acc + m.progress, 0) / team.members.length;
          return (
           <Link href={`/teams/${team.id}`} key={team.id} className="block">
                <Card className="glassmorphic">
                    <CardContent className="p-4 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <Users className="h-8 w-8 text-primary" />
                            <div>
                                <p className="font-semibold">{team.name}</p>
                                <p className="text-sm text-muted-foreground">{team.members.length} عضو - میانگین {Math.round(teamProgress)}%</p>
                            </div>
                        </div>
                        <ChevronLeft className="h-6 w-6 text-muted-foreground" />
                    </CardContent>
                    <CardContent className="px-4 pb-4">
                         <Progress value={teamProgress} />
                    </CardContent>
                </Card>
            </Link>
          )}
        ) : (
          <p className="text-muted-foreground text-center py-8">شما در هیچ گروهی عضو نیستید.</p>
        )}
      </div>
    </div>
  );
}
