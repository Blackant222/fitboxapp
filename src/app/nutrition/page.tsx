import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, ChefHat, Timer, ScanLine, ChevronLeft } from 'lucide-react';

const nutritionFeatures = [
  {
    href: '/calorie-tracker',
    title: 'شمارنده کالری',
    description: 'کالری و مواد مغذی را با عکس یا دستی ثبت کنید.',
    icon: Camera
  },
  {
    href: '/meal-planner',
    title: 'برنامه‌ریز غذا',
    description: 'بر اساس مواد اولیه خود دستور پخت دریافت کنید.',
    icon: ChefHat
  },
  {
    href: '/fasting',
    title: 'ردیاب روزه',
    description: 'پنجره‌های روزه‌داری و خوردن خود را دنبال کنید.',
    icon: Timer
  },
  {
    href: '/scanner',
    title: 'اسکنر محصول',
    description: 'اطلاعات تغذیه‌ای محصولات را با اسکن برچسب بدست آورید.',
    icon: ScanLine
  },
];

export default function NutritionPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">تغذیه</h1>
        <p className="text-muted-foreground">
          ابزارهای خود برای مدیریت رژیم غذایی و تغذیه سالم را انتخاب کنید.
        </p>
      </div>
      
      <div className="space-y-4">
        {nutritionFeatures.map(feature => (
          <Link href={feature.href} key={feature.href} className="block">
            <Card className="shadow-soft hover:bg-secondary/50 transition-colors">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                  <div>
                    <p className="font-bold">{feature.title}</p>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
                <ChevronLeft className="h-6 w-6 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
