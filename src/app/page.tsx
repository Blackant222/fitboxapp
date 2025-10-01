import Link from "next/link";
import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";
import {
  Dumbbell,
  BookOpen,
  CalendarCheck,
  Camera,
  ChefHat,
  Timer,
  ScanLine,
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const features = [
  {
    title: "گزارش تمرین",
    description: "ست‌ها، تکرارها و وزنه‌ها را ثبت کنید. پیشرفت خود را مشاهده کنید.",
    href: "/workouts",
    icon: Dumbbell,
    imageId: "dashboardStrength",
  },
  {
    title: "تمرین در دفتر",
    description: "تمرینات کوتاه و هدایت‌شده برای محیط کار شما.",
    href: "/office-workout",
    icon: BookOpen,
    imageId: "dashboardOffice",
  },
  {
    title: "چالش‌های ۳۰ روزه",
    description: "برنامه‌های ساختاریافته با سختی تدریجی.",
    href: "/challenges",
    icon: CalendarCheck,
    imageId: "dashboardChallenge",
  },
  {
    title: "کالری شمار",
    description: "با هوش مصنوعی کالری را از روی عکس غذا تخمین بزنید.",
    href: "/calorie-tracker",
    icon: Camera,
    imageId: "dashboardCalories",
  },
  {
    title: "آشپز شخصی",
    description: "بر اساس مواد اولیه خود، پیشنهاد غذا دریافت کنید.",
    href: "/meal-planner",
    icon: ChefHat,
    imageId: "dashboardChef",
  },
  {
    title: "رهگیر روزه‌داری",
    description: "پنجره‌های خوردن و روزه‌داری خود را به راحتی دنبال کنید.",
    href: "/fasting",
    icon: Timer,
    imageId: "dashboardFasting",
  },
  {
    title: "اسکنر برچسب محصول",
    description: "برای اطلاعات تغذیه‌ای و هشدارهای سلامتی، برچسب‌ها را اسکن کنید.",
    href: "/scanner",
    icon: ScanLine,
    imageId: "dashboardScanner",
  },
];

export default function DashboardPage() {
    const getImage = (id: string): ImagePlaceholder => {
        return PlaceHolderImages.find((img) => img.id === id) || PlaceHolderImages[0];
    };

  return (
    <div className="space-y-6">
      <Card className="shadow-soft">
        <CardContent className="p-6 flex items-center gap-4">
          <Avatar className="h-16 w-16 shadow-soft">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" />
            <AvatarFallback>ش</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold">خوش آمدید!</h2>
            <p className="text-muted-foreground">"تنها راه انجام کارهای بزرگ، دوست داشتن کاری است که انجام می‌دهید."</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
            const image = getImage(feature.imageId);
            return (
          <Link href={feature.href} key={feature.href} className="group">
            <Card className="h-full overflow-hidden transition-all duration-200 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1 shadow-soft">
              <CardHeader className="p-0">
                <div className="relative h-40 w-full">
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                    />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <feature.icon className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-headline font-bold">{feature.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          </Link>
        )})}
      </div>
    </div>
  );
}
