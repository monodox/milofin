"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogOut, Search, Menu, X } from "lucide-react";
import { useSidebar } from "@/contexts/sidebar-context";

export function ConsoleHeader() {
  const { isOpen, toggleSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center">
        {/* Logo */}
        <div className={`flex items-center gap-2 border-r h-full px-4 transition-all duration-300 ${isOpen ? 'w-64' : 'w-16'}`}>
          <Link href="/console/dashboard" className="flex items-center gap-2">
            <Image
              src="/icons/icon-dark.png"
              alt="MiloFin"
              width={36}
              height={36}
              className="dark:invert"
            />
            {isOpen && <span className="font-bold text-xl">MiloFin</span>}
          </Link>
        </div>

        {/* Sidebar Toggle & Search */}
        <div className="flex-1 flex items-center gap-4 px-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleSidebar}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          {/* Universal Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-10 w-full h-9"
              />
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 px-4">
          <Button variant="ghost" size="icon">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
