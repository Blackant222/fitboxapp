import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, ScanLine, Utensils, Link as LinkIcon, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export default function DashboardPage() {

  return (
    <div className="space-y-6">
      <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
        <CardContent className="p-4 flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" />
            <AvatarFallback>ش</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold text-primary">خوش آمدید!</h2>
            <p className="text-muted-foreground text-sm">امروز به سوی سلامتی گام بردارید!</p>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle>چالش فعال: چالش پلانک</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">روز ۵ از ۳۰</p>
            <Progress value={16} />
            <Button variant="link" asChild className="p-0 text-secondary">
              <Link href="/challenges/plank">مشاهده</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle>وضعیت روزه‌داری</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-lg font-bold">ناشتا: ۲ ساعت باقی‌مانده</p>
             <Button variant="link" asChild className="p-0 text-secondary">
              <Link href="/fasting">جزئیات</Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle>یادآوری دارو و مکمل</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">یادآورهای خود را در اپلیکیشن سینا مدیریت کنید.</p>
             <Button variant="link" asChild className="p-0 text-secondary">
              <Link href="/supplements">
                باز کردن اپ سینا 
                <LinkIcon className="mr-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-glass/80 backdrop-blur-2xl border border-white/10 shadow-glass">
          <CardHeader>
            <CardTitle>آخرین تمرین</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>پرس سینه, ۱۴۰۳/۰۴/۲۲, ۳ ست ۱۰ تکرار</p>
             <Button variant="link" asChild className="p-0 text-secondary">
              <Link href="/workouts/1">مشاهده</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button asChild className="bg-primary/80 text-primary-foreground h-16 hover:bg-primary">
          <Link href="/workouts/new"><Dumbbell className="ml-2"/>ثبت تمرین</Link>
        </Button>
        <Button asChild className="bg-primary/80 text-primary-foreground h-16 hover:bg-primary">
          <Link href="/scanner/new"><ScanLine className="ml-2"/>اسکن محصول</Link>
        </Button>
        <Button asChild className="bg-primary/80 text-primary-foreground h-16 hover:bg-primary">
          <Link href="/calorie-tracker/add"><Utensils className="ml-2"/>اضافه کردن غذا</Link>
        </Button>
        <Button asChild className="bg-primary/80 text-primary-foreground h-16 hover:bg-primary">
          <Link href="/teams"><Users className="ml-2"/>گروه‌ها</Link>
        </Button>
      </div>
    </div>
  );
}
