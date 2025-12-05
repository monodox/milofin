"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/contexts/sidebar-context";
import {
  LayoutDashboard,
  Wallet,
  Eye,
  Bell,
  Settings,
} from "lucide-react";

const navItems = [
  {
    title: "Dashboard",
    href: "/console/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Portfolio",
    href: "/console/portfolio",
    icon: Wallet,
  },
  {
    title: "Watchlist",
    href: "/console/watchlist",
    icon: Eye,
  },
  {
    title: "Alerts",
    href: "/console/alerts",
    icon: Bell,
  },
  {
    title: "Settings",
    href: "/console/settings",
    icon: Settings,
  },
];

export function ConsoleSidebar() {
  const pathname = usePathname();
  const { isOpen } = useSidebar();

  return (
    <aside className={cn(
      "hidden md:flex flex-col fixed left-0 top-16 bottom-0 border-r bg-background/95 transition-all duration-300",
      isOpen ? "w-64" : "w-16"
    )}>
      <nav className={cn(
        "flex-1 space-y-1 overflow-y-auto",
        isOpen ? "p-4" : "p-2"
      )}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-lg text-sm font-medium transition-colors relative",
                isOpen ? "gap-3 px-3 py-3" : "justify-center py-3 px-0",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              title={!isOpen ? item.title : undefined}
            >
              <div className={cn("flex items-center justify-center", isOpen ? "w-5" : "w-full")}>
                <Icon className="h-5 w-5" />
              </div>
              {isOpen && <span className="whitespace-nowrap">{item.title}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
