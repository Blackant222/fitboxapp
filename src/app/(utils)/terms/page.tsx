import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="space-y-8">
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>شرایط خدمات</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            به فیت‌باکس خوش آمدید! با استفاده از این برنامه، شما با شرایط زیر موافقت می‌کنید.
          </p>
          <h4 className="font-bold text-foreground">استفاده از برنامه</h4>
          <p>
            شما موافقت می‌کنید که از فیت‌باکس فقط برای اهداف قانونی و مرتبط با سلامتی و تندرستی استفاده کنید. مسئولیت تمام محتوایی که در برنامه وارد می‌کنید بر عهده شماست.
          </p>
          <h4 className="font-bold text-foreground">توصیه‌های پزشکی</h4>
          <p>
            فیت‌باکس یک ابزار کمکی برای سبک زندگی سالم است و جایگزین توصیه‌های پزشکی حرفه‌ای نیست. قبل از شروع هر برنامه ورزشی یا رژیم غذایی جدید با پزشک خود مشورت کنید.
          </p>
           <h4 className="font-bold text-foreground">خدمات هوش مصنوعی</h4>
          <p>
            تخمین‌های ارائه شده توسط هوش مصنوعی (مانند کالری یا اطلاعات تغذیه‌ای) تقریبی هستند و نباید به عنوان داده‌های دقیق پزشکی تلقی شوند.
          </p>
           <Button asChild className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/settings">بازگشت به تنظیمات</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
