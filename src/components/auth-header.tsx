"use client";

import Link from "next/link";
import { Icons } from "@/components/icons";
import { ThemeToggle } from "./theme-toggle";

export function AuthHeader() {
  return (
    <header className="fixed top-0 w-full max-w-md mx-auto h-16 bg-glass/60 backdrop-blur-2xl border-b border-white/10 flex items-center justify-between px-4 z-50 left-1/2 -translate-x-1/2 shadow-glass">
       <Link href="/" className="flex items-center gap-2">
        <Icons.logo className="h-8 w-8 text-primary" />
      </Link>
      <ThemeToggle />
    </header>
  );
}
