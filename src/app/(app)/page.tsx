import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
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

const features = [
  {
    title: "Strength Log",
    description: "Log sets, reps, and weights. Visualize your progress.",
    href: "/strength-training",
    icon: Dumbbell,
    imageId: "dashboardStrength",
  },
  {
    title: "Office Workout",
    description: "Short, guided workouts for your office environment.",
    href: "/office-workout",
    icon: BookOpen,
    imageId: "dashboardOffice",
  },
  {
    title: "30-Day Challenges",
    description: "Structured programs with progressive difficulty.",
    href: "/fitness-challenges",
    icon: CalendarCheck,
    imageId: "dashboardChallenge",
  },
  {
    title: "Calorie Counter",
    description: "Estimate calories from food photos with AI.",
    href: "/calorie-counter",
    icon: Camera,
    imageId: "dashboardCalories",
  },
  {
    title: "Personal Diet Chef",
    description: "Get recipe suggestions based on your ingredients.",
    href: "/diet-chef",
    icon: ChefHat,
    imageId: "dashboardChef",
  },
  {
    title: "Intermittent Fasting",
    description: "Track your eating and fasting windows with ease.",
    href: "/fasting-tracker",
    icon: Timer,
    imageId: "dashboardFasting",
  },
  {
    title: "Product Label Scanner",
    description: "Scan labels for nutritional info and health warnings.",
    href: "/label-scanner",
    icon: ScanLine,
    imageId: "dashboardScanner",
  },
];

export default function DashboardPage() {
    const getImage = (id: string): ImagePlaceholder => {
        return PlaceHolderImages.find((img) => img.id === id) || PlaceHolderImages[0];
    };

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome to FITBOX</h1>
        <p className="text-muted-foreground">
          Your all-in-one fitness and nutrition partner.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
            const image = getImage(feature.imageId);
            return (
          <Link href={feature.href} key={feature.href} className="group">
            <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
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
                  <CardTitle className="text-xl font-headline">{feature.title}</CardTitle>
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
