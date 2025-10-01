import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="space-y-8">
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>سیاست حفظ حریم خصوصی</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            در فیت‌باکس، ما به حریم خصوصی شما احترام می‌گذاریم. این سند نحوه جمع‌آوری، استفاده و محافظت از اطلاعات شما را توضیح می‌دهد.
          </p>
          <h4 className="font-bold text-foreground">اطلاعاتی که جمع‌آوری می‌کنیم</h4>
          <p>
            - اطلاعات پروفایل: نام، ایمیل و سایر اطلاعاتی که هنگام ثبت‌نام وارد می‌کنید.
            <br />
            - داده‌های سلامتی: اطلاعات مربوط به تمرینات، وعده‌های غذایی، چالش‌ها و سایر فعالیت‌هایی که در برنامه ثبت می‌کنید.
            <br />
            - داده‌های هوش مصنوعی: برای ویژگی‌هایی مانند شمارنده کالری و اسکنر محصول، عکس‌هایی که آپلود می‌کنید برای تحلیل به سرویس‌های هوش مصنوعی (Genkit/Gemini) ارسال می‌شوند. این داده‌ها به صورت ناشناس برای بهبود مدل‌ها استفاده می‌شوند.
          </p>
          <h4 className="font-bold text-foreground">چگونه از اطلاعات شما استفاده می‌کنیم</h4>
          <p>
            اطلاعات شما برای شخصی‌سازی تجربه کاربری، ارائه پیشنهادات مناسب و تحلیل پیشرفت شما استفاده می‌شود. ما هرگز اطلاعات شخصی شما را بدون اجازه به اشخاص ثالث نمی‌فروشیم.
          </p>
           <Button asChild className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/settings">بازگشت به تنظیمات</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
