
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';

export default function NewTeamPage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleCreate = () => {
        // Logic to create team and send invites
        toast({
            title: "گروه ایجاد شد",
            description: "دعوت‌نامه‌ها برای اعضای جدید ارسال شد.",
        });
        router.push('/teams/new-team-id'); // Redirect to the new team's page
    }

  return (
    <div className="space-y-8">
      <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>ایجاد گروه جدید</CardTitle>
          <CardDescription>یک گروه خصوصی برای به اشتراک گذاشتن پیشرفت با دوستان ایجاد کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <Label htmlFor="group-name">نام گروه</Label>
                <Input id="group-name" placeholder="مثلا: گروه دوستان" className="bg-background/20"/>
            </div>
             <div>
                <Label htmlFor="group-desc">توضیحات (اختیاری)</Label>
                <Textarea id="group-desc" placeholder="مثلا: چالش‌های تناسب اندام با دوستان" className="bg-background/20"/>
            </div>
             <div>
                <Label htmlFor="group-invites">دعوت با شماره تلفن</Label>
                <Textarea id="group-invites" placeholder="شماره‌ها را با کاما جدا کنید... \n+989123456789, +98912..." className="bg-background/20 text-left" dir="ltr"/>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <Label htmlFor="is-private">گروه خصوصی</Label>
                <Switch id="is-private" defaultChecked={true} />
            </div>
             <Button onClick={handleCreate} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Save className="ml-2 h-4 w-4" />
                ایجاد و ارسال دعوت‌نامه
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
