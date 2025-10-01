import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Camera, ChefHat, Timer, ScanLine } from 'lucide-react';
import { Button } from '@/components/ui/button';

const nutritionFeatures = [
  {
    href: '/calorie-tracker',
    title: 'شمارنده کالری',
    description: 'هدف: ۲۰۰۰, مصرف: ۱۲۰۰ کالری',
    icon: Camera
  },
  {
    href: '/meal-planner',
    title: 'برنامه‌ریز غذا',
    description: 'شام امشب: سالاد مرغ',
    icon: ChefHat
  },
  {
    href: '/fasting',
    title: 'ردیاب روزه',
    description: 'ناشتا: ۳ ساعت باقی‌مانده',
    icon: Timer
  },
  {
    href: '/scanner',
    title: 'اسکنر محصول',
    description: 'آخرین اسکن: شیر, ۱۲۰ کالری',
    icon: ScanLine
  },
];

export default function NutritionPage() {
  return (
    <div className="space-y-6">
       <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-primary">تغذیه</CardTitle>
        </CardHeader>
      </Card>
      
      <div className="space-y-4">
        {nutritionFeatures.map(feature => (
          <Link href={feature.href} key={feature.href} className="block">
            <Card className="shadow-soft hover:bg-secondary/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                  <div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                 <Button variant="link" className="p-0 text-secondary">مشاهده</Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

       <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-center">دسترسی سریع</h3>
            <div className="grid grid-cols-2 gap-4">
                <Button asChild variant="outline">
                    <Link href="/calorie-tracker/add">اضافه کردن غذا</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/meal-planner/add">برنامه غذایی</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/scanner/new">اسکن محصول</Link>
                </Button>
                 <Button asChild variant="outline">
                    <Link href="/fasting/setup">تنظیم روزه</Link>
                </Button>
            </div>
       </div>
    </div>
  );
}
