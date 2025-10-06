
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icons } from "@/components/icons";
import { ThemeToggle } from "./theme-toggle";
import { useData } from "@/hooks/use-data";
import { Button } from "./ui/button";

export function SiteHeader() {
  const { user } = useData();

  return (
    <header className="fixed top-0 w-full max-w-md mx-auto h-16 bg-glass/60 backdrop-blur-2xl border-b border-border flex items-center justify-between px-4 z-50 left-1/2 -translate-x-1/2 shadow-glass">
       <Link href="/" className="flex items-center gap-2">
        <Icons.logo className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold text-primary">فیت‌باکس</h1>
      </Link>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link href="/settings">
          <Avatar className="w-9 h-9 glassmorphic p-0.5 hover:ring-2 hover:ring-primary/20 transition duration-200">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" />
            <AvatarFallback>{user.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
