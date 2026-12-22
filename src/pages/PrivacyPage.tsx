import { useEffect } from 'react';
import { LinkButton } from '../components/ui/Button';
import { SITE_CONFIG } from '../content/site';
import { applyRouteSeo } from '../lib/seo';

export default function PrivacyPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'Privacy Policy — Morrow Cup',
      description:
        'Learn how Morrow Cup handles local browser storage, contact inquiries, and newsletter sign-ups.',
      path: '/privacy',
    });
  }, []);

  return (
    <div className="bg-cream pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-[740px] px-5 sm:px-8">
        <h1
          className="font-medium text-espresso tracking-[-0.02em]"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', lineHeight: 1.15 }}
        >
          Privacy policy
        </h1>
        <p className="mt-3 text-[0.9rem] text-muted">
          Effective date: Working sample edition for {SITE_CONFIG.brandName}
        </p>

        <div className="mt-10 space-y-8 text-[0.97rem] leading-[1.75] text-espresso/90 border-t border-latte pt-8">
          <section>
            <h2 className="text-[1.2rem] font-medium text-espresso mb-2">
              1. Local browser storage
            </h2>
            <p className="text-muted">
              Your order list and saved favorites are stored strictly in your browser&apos;s{' '}
              <code>localStorage</code> so they persist across refreshes. Nothing is synced to an external account, and you can clear your order list anytime from the order drawer.
            </p>
          </section>

          <section>
            <h2 className="text-[1.2rem] font-medium text-espresso mb-2">
              2. Newsletter and contact forms
            </h2>
            <p className="text-muted">
              When configured with live backend endpoints, the newsletter and contact forms send only the fields you enter (name, email, topic, message, and consent status). When endpoints are not configured, the forms run in demo mode and transmit no data anywhere.
            </p>
          </section>

          <section>
            <h2 className="text-[1.2rem] font-medium text-espresso mb-2">
              3. Embedded maps
            </h2>
            <p className="text-muted">
              To avoid unnecessary third-party requests on initial load, the interactive OpenStreetMap frame on our Visit section only loads after you explicitly click &ldquo;Load interactive map.&rdquo;
            </p>
          </section>

          <section>
            <h2 className="text-[1.2rem] font-medium text-espresso mb-2">
              4. Contact
            </h2>
            <p className="text-muted">
              Questions regarding this sample privacy statement can be sent to{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-caramel underline underline-offset-4 hover:text-caramel-hover"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12">
          <LinkButton to="/" variant="secondary" withArrow>
            Return home
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
