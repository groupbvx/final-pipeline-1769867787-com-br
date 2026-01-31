import { Metadata } from 'next';
import { Breadcrumb } from '@/components/blog/Breadcrumb';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service | TechFlow Hub',
  description: 'Terms of Service for TechFlow Hub - Rules and guidelines for using our website.',
};

export default function TermsPage() {
  const lastUpdated = 'January 30, 2025';

  return (
    <div className="py-12">
      <div className="container max-w-4xl">
        <Breadcrumb items={[{ label: 'Terms of Service' }]} />

        <header className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Terms of Service
          </h1>
          <p className="text-muted">
            Last updated: {lastUpdated}
          </p>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using {SITE_CONFIG.name} (&quot;the Website&quot;), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
            </p>
          </section>

          <section className="mb-8">
            <h2>2. Description of Service</h2>
            <p>
              {SITE_CONFIG.name} provides technology news, software reviews, tutorials, and related content. We reserve the right to modify, suspend, or discontinue any aspect of the service at any time without notice.
            </p>
          </section>

          <section className="mb-8">
            <h2>3. User Conduct</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Website for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to any part of the Website</li>
              <li>Interfere with or disrupt the Website or servers</li>
              <li>Copy, reproduce, or distribute our content without permission</li>
              <li>Post or transmit any harmful, threatening, or offensive content</li>
              <li>Use automated systems to access the Website without permission</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>4. Intellectual Property</h2>
            <p>
              All content on this Website, including text, graphics, logos, images, and software, is the property of {SITE_CONFIG.name} or its content suppliers and is protected by copyright and other intellectual property laws.
            </p>
            <p>
              You may not reproduce, distribute, modify, or create derivative works from any content without our express written permission.
            </p>
          </section>

          <section className="mb-8">
            <h2>5. User-Generated Content</h2>
            <p>
              If you submit content to our Website (such as comments), you grant us a non-exclusive, royalty-free, perpetual, and worldwide license to use, modify, publish, and distribute that content.
            </p>
            <p>
              You are solely responsible for the content you submit and must ensure it does not infringe on any third-party rights.
            </p>
          </section>

          <section className="mb-8">
            <h2>6. Disclaimer of Warranties</h2>
            <p>
              The Website and its content are provided &quot;as is&quot; and &quot;as available&quot; without any warranties of any kind, either express or implied. We do not guarantee that:
            </p>
            <ul>
              <li>The Website will be uninterrupted or error-free</li>
              <li>The content will be accurate or complete</li>
              <li>Any errors will be corrected</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2>7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, {SITE_CONFIG.name} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Website.
            </p>
          </section>

          <section className="mb-8">
            <h2>8. External Links</h2>
            <p>
              Our Website may contain links to third-party websites. We have no control over the content or practices of these websites and are not responsible for their privacy policies or terms of service.
            </p>
          </section>

          <section className="mb-8">
            <h2>9. Newsletter</h2>
            <p>
              By subscribing to our newsletter, you consent to receive emails from us. You can unsubscribe at any time by clicking the unsubscribe link in any email.
            </p>
          </section>

          <section className="mb-8">
            <h2>10. Advertising</h2>
            <p>
              Our Website displays advertisements from third-party ad networks. These ads may use cookies to serve relevant content. We are not responsible for the content or accuracy of third-party advertisements.
            </p>
          </section>

          <section className="mb-8">
            <h2>11. Modifications to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting. Your continued use of the Website after changes are posted constitutes your acceptance of the modified terms.
            </p>
          </section>

          <section className="mb-8">
            <h2>12. Governing Law</h2>
            <p>
              These Terms of Service shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2>13. Severability</h2>
            <p>
              If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.
            </p>
          </section>

          <section>
            <h2>14. Contact Information</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <ul>
              <li>Email: legal@techflowhub.com</li>
              <li>Website: {SITE_CONFIG.domain}</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
