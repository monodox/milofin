"use client";

import React from "react";
import { ConsoleHeader } from "@/components/console-header";
import { ConsoleSidebar } from "@/components/console-sidebar";
import { SidebarProvider, useSidebar } from "@/contexts/sidebar-context";

function ConsoleLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isOpen } = useSidebar();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <ConsoleHeader />
      <div className="flex flex-1">
        <ConsoleSidebar />
        <main className={cn(
          "flex-1 overflow-y-auto transition-all duration-300",
          isOpen ? "ml-64" : "ml-16"
        )}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <ConsoleLayoutContent>{children}</ConsoleLayoutContent>
    </SidebarProvider>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
