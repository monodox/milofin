import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function TermsOfServicePage() {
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
        <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: December 5, 2025</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Agreement to Terms</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            These Terms of Service (&quot;Terms&quot;) govern your access to and use of MiloFin&apos;s 
            website, services, and applications (collectively, the &quot;Service&quot;). By accessing 
            or using our Service, you agree to be bound by these Terms.
          </p>
          <p>
            If you do not agree to these Terms, you may not access or use the Service.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Eligibility</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            You must be at least 18 years old to use our Service. By using the Service, you represent 
            and warrant that:
          </p>
          <ul>
            <li>You are at least 18 years of age</li>
            <li>You have the legal capacity to enter into these Terms</li>
            <li>You will not use the Service for any illegal purpose</li>
            <li>Your use of the Service will not violate any applicable law or regulation</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account Registration</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>To use certain features of the Service, you must register for an account. When you register:</p>
          <ul>
            <li>You must provide accurate, current, and complete information</li>
            <li>You must maintain and update your information to keep it accurate</li>
            <li>You are responsible for maintaining the security of your account</li>
            <li>You are responsible for all activities that occur under your account</li>
            <li>You must immediately notify us of any unauthorized use of your account</li>
          </ul>
          <p>
            We reserve the right to suspend or terminate your account if any information provided proves 
            to be inaccurate, false, or misleading.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Acceptable Use</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>You agree not to:</p>
          <ul>
            <li>Use the Service for any illegal purpose or in violation of any laws</li>
            <li>Violate or infringe the rights of others, including intellectual property rights</li>
            <li>Transmit any harmful code, viruses, or malware</li>
            <li>Attempt to gain unauthorized access to the Service or related systems</li>
            <li>Interfere with or disrupt the Service or servers</li>
            <li>Use automated systems to access the Service without permission</li>
            <li>Impersonate any person or entity</li>
            <li>Harass, abuse, or harm other users</li>
            <li>Collect or store personal data about other users</li>
            <li>Use the Service to provide investment advice without proper licensing</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Investment Information Disclaimer</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 my-4">
            <p className="font-semibold">Important Investment Disclaimer:</p>
          </div>
          <ul>
            <li>
              <strong>Not Financial Advice:</strong> The information provided through our Service is for 
              informational purposes only and does not constitute financial, investment, or legal advice.
            </li>
            <li>
              <strong>No Guarantees:</strong> We do not guarantee the accuracy, completeness, or timeliness 
              of any information provided. Market data may be delayed.
            </li>
            <li>
              <strong>Investment Risks:</strong> All investments involve risk, including the potential loss 
              of principal. Past performance does not guarantee future results.
            </li>
            <li>
              <strong>Your Responsibility:</strong> You are solely responsible for your investment decisions. 
              You should conduct your own research and consult with qualified financial advisors.
            </li>
            <li>
              <strong>No Liability:</strong> We are not liable for any investment losses or damages resulting 
              from your use of the Service.
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Intellectual Property Rights</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            The Service and its original content, features, and functionality are owned by MiloFin and 
            are protected by international copyright, trademark, patent, trade secret, and other intellectual 
            property laws.
          </p>
          <p>You may not:</p>
          <ul>
            <li>Copy, modify, or distribute the Service or any part of it</li>
            <li>Reverse engineer or attempt to extract source code</li>
            <li>Remove or modify any copyright or proprietary notices</li>
            <li>Use our trademarks or branding without permission</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User Content</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            You may be able to post, upload, or submit content to the Service (&quot;User Content&quot;). 
            By submitting User Content, you:
          </p>
          <ul>
            <li>Retain ownership of your User Content</li>
            <li>Grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, and display your User Content</li>
            <li>Represent that you have the right to submit the User Content</li>
            <li>Are responsible for your User Content</li>
          </ul>
          <p>
            We reserve the right to remove any User Content that violates these Terms or is otherwise objectionable.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Third-Party Services</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Our Service may contain links to third-party websites or services. We are not responsible for 
            the content, privacy policies, or practices of third-party websites or services.
          </p>
          <p>
            We use third-party data providers for market information. The accuracy and availability of 
            this data is subject to the terms of these third-party providers.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Service Availability</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            We strive to provide reliable service, but we do not guarantee that the Service will be 
            available at all times. We may:
          </p>
          <ul>
            <li>Experience downtime for maintenance or updates</li>
            <li>Modify or discontinue features without notice</li>
            <li>Limit access to certain features or users</li>
          </ul>
          <p>
            We are not liable for any loss or damage resulting from service interruptions.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Termination</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            We may terminate or suspend your account and access to the Service immediately, without prior 
            notice, for any reason, including:
          </p>
          <ul>
            <li>Violation of these Terms</li>
            <li>Fraudulent or illegal activity</li>
            <li>Extended periods of inactivity</li>
            <li>At our sole discretion</li>
          </ul>
          <p>
            You may terminate your account at any time by contacting us. Upon termination, your right to 
            use the Service will immediately cease.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Limitation of Liability</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            To the maximum extent permitted by law, MiloFin shall not be liable for any indirect, incidental, 
            special, consequential, or punitive damages, including loss of profits, data, or investments, 
            arising out of or related to your use of the Service.
          </p>
          <p>
            Our total liability to you for all claims arising from your use of the Service shall not exceed 
            the amount you paid us in the twelve months prior to the claim.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Indemnification</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            You agree to indemnify, defend, and hold harmless MiloFin and its officers, directors, employees, 
            and agents from any claims, liabilities, damages, losses, and expenses arising out of or related to:
          </p>
          <ul>
            <li>Your use of the Service</li>
            <li>Your violation of these Terms</li>
            <li>Your violation of any rights of another party</li>
            <li>Your User Content</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dispute Resolution</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Any disputes arising out of or relating to these Terms or the Service shall be resolved through 
            binding arbitration in accordance with applicable arbitration rules, except that either party may 
            seek injunctive relief in court.
          </p>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the applicable 
            jurisdiction, without regard to its conflict of law provisions.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Changes to Terms</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            We reserve the right to modify these Terms at any time. We will notify you of material changes 
            by posting the new Terms on this page and updating the &quot;Last updated&quot; date.
          </p>
          <p>
            Your continued use of the Service after any changes constitutes acceptance of the new Terms.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>If you have any questions about these Terms, please contact us:</p>
          <ul>
            <li>By email: legal@milofin.com</li>
            <li>By visiting our contact page</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
