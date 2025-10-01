"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Dumbbell, Trophy, Apple, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/workouts", label: "تمرینات", icon: Dumbbell },
  { href: "/challenges", label: "چالش‌ها", icon: Trophy },
  { href: "/meal-planner", label: "تغذیه", icon: Apple },
  { href: "/settings", label: "تنظیمات", icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-4 w-full max-w-md mx-auto h-20 bg-background/80 backdrop-blur-sm rounded-2xl flex justify-around items-center px-4 dir-rtl shadow-soft z-50 left-1/2 -translate-x-1/2">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link href={item.href} key={item.href}>
            <div
              className={cn(
                "flex flex-col items-center gap-1 text-xs transition duration-200",
                isActive ? "text-accent" : "text-gray-500 dark:text-gray-400"
              )}
            >
              <item.icon className="w-6 h-6" />
              <span>{item.label}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
