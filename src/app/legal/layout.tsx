import React from "react";
import { AppHeader } from "@/components/app-header";
import { AppFooter } from "@/components/app-footer";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <div className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        {children}
      </div>
      <AppFooter />
    </div>
  );
}
