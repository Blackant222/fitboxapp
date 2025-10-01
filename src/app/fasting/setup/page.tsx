'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function FastingSetupPage() {
    const { toast } = useToast();
    const router = useRouter();

    const handleSave = () => {
        toast({
            title: "تنظیمات ذخیره شد",
            description: "برنامه روزه‌داری شما با موفقیت به‌روزرسانی شد.",
        });
        router.push('/fasting');
    }

  return (
    <div className="space-y-8">
      <Card className="bg-glass backdrop-blur-lg border border-white/10 shadow-glass">
        <CardHeader>
          <CardTitle>تنظیم برنامه روزه‌داری</CardTitle>
          <CardDescription>برنامه روزه‌داری متناوب خود را انتخاب و سفارشی کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <Label className="font-semibold">برنامه خود را انتخاب کنید</Label>
                <RadioGroup defaultValue="16-8" className="mt-2 grid grid-cols-2 gap-4">
                    <div>
                        <RadioGroupItem value="16-8" id="16-8" className="peer sr-only" />
                        <Label htmlFor="16-8" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary shadow-soft cursor-pointer">
                            <span className="font-bold">16:8</span>
                            <span className="text-xs">۱۶ ساعت روزه، ۸ ساعت خوردن</span>
                        </Label>
                    </div>
                    <div>
                         <RadioGroupItem value="18-6" id="18-6" className="peer sr-only" />
                        <Label htmlFor="18-6" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary shadow-soft cursor-pointer">
                            <span className="font-bold">18:6</span>
                            <span className="text-xs">۱۸ ساعت روزه، ۶ ساعت خوردن</span>
                        </Label>
                    </div>
                     <div>
                         <RadioGroupItem value="20-4" id="20-4" className="peer sr-only" />
                        <Label htmlFor="20-4" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary shadow-soft cursor-pointer">
                            <span className="font-bold">20:4</span>
                            <span className="text-xs">۲۰ ساعت روزه، ۴ ساعت خوردن</span>
                        </Label>
                    </div>
                     <div>
                         <RadioGroupItem value="5-2" id="5-2" className="peer sr-only" />
                        <Label htmlFor="5-2" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary shadow-soft cursor-pointer">
                            <span className="font-bold">5:2</span>
                            <span className="text-xs">۵ روز عادی، ۲ روز محدودیت کالری</span>
                        </Label>
                    </div>
                </RadioGroup>
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4 shadow-soft">
                <div className="space-y-0.5">
                    <Label className="text-base">یادآوری‌ها</Label>
                    <p className="text-sm text-muted-foreground">
                        برای شروع و پایان پنجره‌ها اعلان دریافت کنید.
                    </p>
                </div>
                <Switch />
            </div>
            <Button onClick={handleSave} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">ذخیره تنظیمات</Button>
        </CardContent>
      </Card>
    </div>
  );
}
