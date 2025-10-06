
"use client";

import Link from "next/link";
import { Icons } from "@/components/icons";
import { ThemeToggle } from "./theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useData } from "@/hooks/use-data";

export function SiteHeader() {
  const { user } = useData();

  return (
    <header className="fixed top-0 w-full max-w-md mx-auto h-16 bg-transparent flex items-center justify-between px-4 z-50 left-1/2 -translate-x-1/2">
       <div className="absolute inset-0 h-full w-full glassmorphic rounded-b-2xl"></div>
       <Link href="/" className="flex items-center gap-2 z-10">
        <Icons.logo className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold text-primary">فیت‌باکس</h1>
      </Link>
      <div className="flex items-center gap-2 z-10">
        <ThemeToggle />
         <Avatar className="h-8 w-8 border-2 border-primary/50">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" />
            <AvatarFallback>{user.name?.[0]}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
