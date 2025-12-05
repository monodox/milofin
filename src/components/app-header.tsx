import Link from "next/link";
import Image from "next/image";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4">
        <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <Image 
            src="/icons/icon-dark.png" 
            alt="MiloFin Logo" 
            width={40} 
            height={40}
            className="rounded-full"
          />
          <span className="text-xl font-bold">MiloFin</span>
        </Link>
      </div>
    </header>
  );
}
