"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Dumbbell,
  BookOpen,
  CalendarCheck,
  Camera,
  ChefHat,
  Timer,
  ScanLine,
  LayoutDashboard
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/strength-training", label: "Strength Log", icon: Dumbbell },
  { href: "/office-workout", label: "Office Workout", icon: BookOpen },
  { href: "/fitness-challenges", label: "30-Day Challenges", icon: CalendarCheck },
  { href: "/calorie-counter", label: "Calorie Counter", icon: Camera },
  { href: "/diet-chef", label: "Diet Chef", icon: ChefHat },
  { href: "/fasting-tracker", label: "Fasting Tracker", icon: Timer },
  { href: "/label-scanner", label: "Label Scanner", icon: ScanLine },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} legacyBehavior passHref>
            <SidebarMenuButton
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
