import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function CookiePolicyPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-6">
        <Image 
          src="/icons/icon-dark.png" 
          alt="MiloFin Logo" 
          width={48} 
          height={48}
          className="rounded-full"
        />
        <Link href="/auth/login">
          <Button variant="outline" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Button>
        </Link>
      </div>
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Cookie Policy</h1>
        <p className="text-muted-foreground">Last updated: December 5, 2025</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What Are Cookies?</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Cookies are small text files that are placed on your computer or mobile device when you visit 
            a website. They are widely used to make websites work more efficiently and provide information 
            to the owners of the site.
          </p>
          <p>
            Cookies help us understand how you use our platform, remember your preferences, and improve 
            your overall experience.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How We Use Cookies</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>MiloFin uses cookies for several purposes:</p>
          <ul>
            <li><strong>Essential Functionality:</strong> To enable core features of our Service</li>
            <li><strong>Security:</strong> To protect your account and detect fraud</li>
            <li><strong>Preferences:</strong> To remember your settings and choices</li>
            <li><strong>Analytics:</strong> To understand how users interact with our Service</li>
            <li><strong>Performance:</strong> To improve the speed and reliability of our Service</li>
            <li><strong>Marketing:</strong> To show you relevant content and advertisements</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Types of Cookies We Use</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">1. Strictly Necessary Cookies</h3>
            <p className="text-sm text-muted-foreground mb-2">
              These cookies are essential for the website to function properly. They cannot be disabled.
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm"><strong>Examples:</strong></p>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Session management cookies</li>
                <li>• Authentication cookies</li>
                <li>• Security cookies</li>
                <li>• Load balancing cookies</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">2. Functional Cookies</h3>
            <p className="text-sm text-muted-foreground mb-2">
              These cookies enable enhanced functionality and personalization.
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm"><strong>Examples:</strong></p>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Language preferences</li>
                <li>• Theme preferences (dark/light mode)</li>
                <li>• Remember me functionality</li>
                <li>• User interface customization</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">3. Performance Cookies</h3>
            <p className="text-sm text-muted-foreground mb-2">
              These cookies help us understand how visitors interact with our website.
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm"><strong>Examples:</strong></p>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Google Analytics cookies</li>
                <li>• Page load time tracking</li>
                <li>• Error tracking</li>
                <li>• User journey analytics</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">4. Targeting/Advertising Cookies</h3>
            <p className="text-sm text-muted-foreground mb-2">
              These cookies are used to deliver advertisements relevant to you.
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm"><strong>Examples:</strong></p>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Ad network cookies</li>
                <li>• Retargeting cookies</li>
                <li>• Social media tracking pixels</li>
                <li>• Conversion tracking</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Third-Party Cookies</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>We use services from third-party companies that may set their own cookies:</p>
          
          <div className="space-y-4 my-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-semibold">Google Analytics</p>
              <p className="text-sm text-muted-foreground">
                Helps us understand user behavior and improve our service.
              </p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <p className="font-semibold">Authentication Providers</p>
              <p className="text-sm text-muted-foreground">
                For secure login and social media authentication.
              </p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <p className="font-semibold">Market Data Providers</p>
              <p className="text-sm text-muted-foreground">
                To deliver real-time stock, IPO, and mutual fund information.
              </p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <p className="font-semibold">CDN Services</p>
              <p className="text-sm text-muted-foreground">
                To improve loading times and performance.
              </p>
            </div>
          </div>

          <p>
            These third parties have their own privacy policies. We recommend reviewing them to understand 
            how they use your data.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cookie Duration</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>Cookies can be either session cookies or persistent cookies:</p>
          <ul>
            <li>
              <strong>Session Cookies:</strong> Temporary cookies that expire when you close your browser. 
              Used for essential functionality.
            </li>
            <li>
              <strong>Persistent Cookies:</strong> Remain on your device for a set period or until manually 
              deleted. Used to remember your preferences across sessions.
            </li>
          </ul>
          
          <div className="bg-muted p-4 rounded-lg my-4">
            <p className="text-sm font-semibold">Typical Cookie Lifespans:</p>
            <ul className="text-sm space-y-1 mt-2">
              <li>• Session cookies: Until browser closes</li>
              <li>• Authentication cookies: 30 days</li>
              <li>• Preference cookies: 1 year</li>
              <li>• Analytics cookies: 2 years</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Managing Cookies</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>You have several options to manage cookies:</p>
          
          <div className="my-4">
            <h4 className="font-semibold">Browser Settings</h4>
            <p>Most browsers allow you to:</p>
            <ul>
              <li>View cookies stored on your device</li>
              <li>Delete all or specific cookies</li>
              <li>Block all cookies</li>
              <li>Block third-party cookies</li>
              <li>Clear cookies when closing the browser</li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 my-4">
            <p className="font-semibold text-sm">Browser-Specific Instructions:</p>
            <ul className="text-sm space-y-1 mt-2">
              <li>• <strong>Chrome:</strong> Settings → Privacy and security → Cookies</li>
              <li>• <strong>Firefox:</strong> Options → Privacy & Security → Cookies</li>
              <li>• <strong>Safari:</strong> Preferences → Privacy → Cookies</li>
              <li>• <strong>Edge:</strong> Settings → Cookies and site permissions</li>
            </ul>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 my-4">
            <p className="font-semibold text-sm">Important Note:</p>
            <p className="text-sm mt-2">
              Blocking or deleting cookies may affect your ability to use certain features of our Service. 
              Some functionality may not work properly without cookies.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Do Not Track Signals</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Some browsers have a &quot;Do Not Track&quot; feature that lets you tell websites you do not 
            want to have your online activities tracked. We currently do not respond to Do Not Track signals 
            due to lack of industry standards.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Mobile Devices</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Mobile devices may use advertising identifiers instead of cookies. You can control these in 
            your device settings:
          </p>
          <ul>
            <li><strong>iOS:</strong> Settings → Privacy → Advertising → Limit Ad Tracking</li>
            <li><strong>Android:</strong> Settings → Google → Ads → Opt out of Ads Personalization</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Updates to This Policy</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            We may update this Cookie Policy from time to time to reflect changes in our practices or for 
            legal, operational, or regulatory reasons. We encourage you to review this policy periodically.
          </p>
          <p>
            The &quot;Last updated&quot; date at the top of this page indicates when this policy was last revised.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>If you have questions about our use of cookies, please contact us:</p>
          <ul>
            <li>By email: privacy@milofin.com</li>
            <li>By visiting our contact page</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
