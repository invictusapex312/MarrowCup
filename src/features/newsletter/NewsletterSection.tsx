import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CoffeeBeans } from '../../components/packaging/CoffeeBeans';
import { Cup } from '../../components/packaging/Cup';
import { Button } from '../../components/ui/Button';
import { SITE_CONFIG } from '../../content/site';
import { useStore } from '../../hooks/useStore';

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please agree to receive seasonal coffee emails.',
  }),
  company: z.string().max(0).optional(),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterSection() {
  const { announce } = useStore();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'demo' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '', consent: false, company: '' },
  });

  const onSubmit = async (values: NewsletterValues) => {
    if (values.company) return;

    setStatus('submitting');
    setFeedback('');

    const endpoint = import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined;

    if (!endpoint || !endpoint.trim()) {
      await new Promise((r) => setTimeout(r, 320));
      setStatus('demo');
      setFeedback(SITE_CONFIG.demoModeMessage);
      announce(SITE_CONFIG.demoModeMessage);
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: values.email, consent: values.consent }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setFeedback('You are on the morning list. Check your inbox for fresh roast drops.');
      announce('Subscribed to the morning list.');
      reset();
    } catch {
      setStatus('error');
      setFeedback('Could not subscribe right now. Please try again in a moment.');
      announce('Subscription failed. Please try again.');
    }
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="bg-white py-[56px] sm:py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div
          className="relative overflow-hidden rounded-[24px] px-6 py-12 sm:px-12 sm:py-16 lg:py-18"
          style={{
            background:
              'radial-gradient(circle at 10% 50%, #FBF5EE 0%, #F6E6D6 45%, rgba(229,154,118,0.28) 100%)',
          }}
        >
          {/* Tilted dimensional cup on left */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute -left-8 lg:-left-4 -bottom-10 w-[165px] lg:w-[195px]"
            style={{ transform: 'rotate(14deg)' }}
          >
            <Cup
              accent="peach"
              lidColor="espresso"
              productName="Morrow Cup newsletter"
              label="Morning"
              showShadow={false}
              className="w-full h-auto"
            />
          </div>

          {/* Scattered coffee beans on right */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute -right-4 -bottom-4 w-[180px] lg:w-[215px]"
          >
            <CoffeeBeans count="cluster" className="w-full h-auto" />
          </div>

          <div className="relative z-10 mx-auto max-w-[540px] text-center">
            <h2
              id="newsletter-heading"
              className="font-medium text-espresso tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)', lineHeight: 1.2 }}
            >
              Join the morning list
              {SITE_CONFIG.newsletterDiscount ? ` — ${SITE_CONFIG.newsletterDiscount}` : ''}
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              Occasional notes when fresh single-origin roasts leave our drum and seasonal drinks arrive on the bar.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="newsletter-company">Leave blank</label>
                <input
                  id="newsletter-company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('company')}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  disabled={status === 'submitting'}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'newsletter-email-error' : undefined}
                  className="flex-1 min-h-[48px] rounded-full bg-white border border-latte px-5 text-[0.95rem] text-espresso placeholder:text-muted/70 focus:border-caramel focus-visible:outline-2 focus-visible:outline-caramel focus-visible:outline-offset-2"
                  {...register('email')}
                />
                <Button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="sm:w-auto w-full"
                >
                  {status === 'submitting' ? 'Sending...' : 'Subscribe'}
                </Button>
              </div>

              {errors.email && (
                <p
                  id="newsletter-email-error"
                  role="alert"
                  className="mt-2.5 text-left text-[12.5px] font-medium text-[#9B3B2E] pl-2"
                >
                  {errors.email.message}
                </p>
              )}

              <div className="mt-4 flex items-start justify-center gap-2.5 text-left sm:text-center">
                <input
                  id="newsletter-consent"
                  type="checkbox"
                  disabled={status === 'submitting'}
                  aria-invalid={errors.consent ? 'true' : 'false'}
                  aria-describedby={errors.consent ? 'newsletter-consent-error' : undefined}
                  className="mt-1 h-4 w-4 shrink-0 rounded accent-caramel cursor-pointer"
                  {...register('consent')}
                />
                <label
                  htmlFor="newsletter-consent"
                  className="text-[12.5px] leading-snug text-muted cursor-pointer"
                >
                  I agree to receive occasional updates from {SITE_CONFIG.brandName}. You can unsubscribe anytime.
                </label>
              </div>

              {errors.consent && (
                <p
                  id="newsletter-consent-error"
                  role="alert"
                  className="mt-1.5 text-[12.5px] font-medium text-[#9B3B2E]"
                >
                  {errors.consent.message}
                </p>
              )}

              {feedback && (
                <p
                  role="status"
                  className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-medium ${
                    status === 'error'
                      ? 'bg-[#FDF0ED] text-[#9B3B2E]'
                      : 'bg-white text-espresso border border-latte'
                  }`}
                >
                  {status !== 'error' && (
                    <CheckCircle2 className="h-4 w-4 text-caramel shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
