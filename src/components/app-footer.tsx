import Link from "next/link";
import Image from "next/image";

export function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-3 md:pl-8">
            <div className="flex items-center space-x-3">
              <Image 
                src="/icons/icon-dark.png" 
                alt="MiloFin Logo" 
                width={36} 
                height={36}
                className="rounded-full"
              />
              <h3 className="text-lg font-bold">MiloFin</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Your comprehensive platform for navigating the stock market, tracking IPOs, and managing mutual fund investments with confidence and ease.
            </p>
          </div>
          
          <div className="space-y-3 md:text-right md:pr-8">
            <h3 className="text-lg font-bold">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/legal/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/cookies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t">
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} MiloFin. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
