import { Metadata } from 'next';
import { Breadcrumb } from '@/components/blog/Breadcrumb';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy | TechFlow Hub',
  description: 'Privacy Policy for TechFlow Hub - Learn how we collect, use, and protect your data.',
};

export default function PrivacyPage() {
  const lastUpdated = 'January 30, 2025';

  return (
    <div className="py-12">
      <div className="container max-w-4xl">
        <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

        <header className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Privacy Policy
          </h1>
          <p className="text-muted">
            Last updated: {lastUpdated}
          </p>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2>Introduction</h2>
            <p>
              Welcome to {SITE_CONFIG.name}. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website.
            </p>
          </section>

          <section className="mb-8">
            <h2>Information We Collect</h2>
            <h3>Information You Provide</h3>
            <ul>
              <li><strong>Newsletter Subscriptions:</strong> When you subscribe to our newsletter, we collect your email address.</li>
              <li><strong>Contact Forms:</strong> When you contact us, we collect your name, email, and message content.</li>
              <li><strong>Comments:</strong> If you leave comments on our articles, we may collect the data shown in the comment form.</li>
            </ul>

            <h3>Information Collected Automatically</h3>
            <ul>
              <li><strong>Usage Data:</strong> We collect information about how you interact with our website, including pages visited, time spent, and navigation paths.</li>
              <li><strong>Device Information:</strong> We collect information about the device you use to access our website, including browser type, operating system, and screen resolution.</li>
              <li><strong>Cookies:</strong> We use cookies and similar tracking technologies to enhance your experience.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide and maintain our website</li>
              <li>Send you newsletters and updates (if you&apos;ve subscribed)</li>
              <li>Respond to your inquiries and requests</li>
              <li>Analyze and improve our content and user experience</li>
              <li>Display relevant advertisements</li>
              <li>Detect and prevent fraud or abuse</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>Cookies and Tracking</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </p>
            <p>Types of cookies we use:</p>
            <ul>
              <li><strong>Essential Cookies:</strong> Necessary for the website to function properly</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website (PostHog)</li>
              <li><strong>Advertising Cookies:</strong> Used to serve relevant advertisements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>Third-Party Services</h2>
            <p>We may use third-party services that collect information about you:</p>
            <ul>
              <li><strong>PostHog:</strong> For analytics and user behavior tracking</li>
              <li><strong>Revive Adserver:</strong> For displaying advertisements</li>
            </ul>
            <p>Each of these services has their own privacy policy governing their use of your information.</p>
          </section>

          <section className="mb-8">
            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal data. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2>Your Rights</h2>
            <p>Depending on your location, you may have the following rights:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to data processing</li>
              <li>Data portability</li>
              <li>Withdraw consent</li>
            </ul>
            <p>To exercise any of these rights, please contact us using the information below.</p>
          </section>

          <section className="mb-8">
            <h2>Children&apos;s Privacy</h2>
            <p>
              Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
            </p>
          </section>

          <section className="mb-8">
            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section>
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this privacy policy, please contact us at:
            </p>
            <ul>
              <li>Email: privacy@techflowhub.com</li>
              <li>Website: {SITE_CONFIG.domain}</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
