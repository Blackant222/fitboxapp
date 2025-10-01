"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Dumbbell, Trophy, Apple, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/workouts", label: "تمرینات", icon: Dumbbell },
  { href: "/challenges", label: "چالش‌ها", icon: Trophy },
  { href: "/nutrition", label: "تغذیه", icon: Apple },
  { href: "/settings", label: "تنظیمات", icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 w-full max-w-md mx-auto h-20 bg-glass backdrop-blur-2xl rounded-t-2xl flex justify-around items-center px-4 z-50 left-1/2 -translate-x-1/2 border-t border-white/10">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link href={item.href} key={item.href} className="flex-1">
            <div
              className={cn(
                "flex flex-col items-center gap-1 text-xs transition-colors duration-200",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="w-6 h-6" />
              <span>{item.label}</span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
