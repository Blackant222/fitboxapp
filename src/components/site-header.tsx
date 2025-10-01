"use client";

import {
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { Github } from "lucide-react";

export function SiteHeader() {
  const { isMobile } = useSidebar();
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        {isMobile && <SidebarTrigger />}
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
             <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/firebase/studio" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
