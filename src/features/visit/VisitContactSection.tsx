import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { Field, INPUT_CLASSES } from '../../components/ui/Field';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SITE_CONFIG } from '../../content/site';
import { useStore } from '../../hooks/useStore';
import { formatHoursRange, getCafeOpenStatus } from '../../lib/format';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  topic: z.string().trim().min(1, 'Please select a topic.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(1000, 'Message must be under 1000 characters.'),
  website: z.string().max(0).optional(), // honeypot
});

type ContactValues = z.infer<typeof contactSchema>;

export function VisitContactSection() {
  const { announce } = useStore();
  const [openStatus, setOpenStatus] = useState(() => getCafeOpenStatus());
  const [mapLoaded, setMapLoaded] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'demo' | 'error'>('idle');
  const [submitMsg, setSubmitMsg] = useState('');

  // Keep open/closed status live every 60s
  useEffect(() => {
    const id = window.setInterval(() => setOpenStatus(getCafeOpenStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      topic: SITE_CONFIG.contactTopics[0],
      message: '',
      website: '',
    },
  });

  const messageValue = watch('message') ?? '';

  const onSubmit = async (values: ContactValues) => {
    if (values.website) return; // silently drop bot submission

    setSubmitState('submitting');
    setSubmitMsg('');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    if (!endpoint || !endpoint.trim()) {
      await new Promise((r) => setTimeout(r, 450));
      setSubmitState('demo');
      setSubmitMsg(SITE_CONFIG.demoModeMessage);
      announce(SITE_CONFIG.demoModeMessage);
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          topic: values.topic,
          message: values.message,
        }),
      });
      if (!res.ok) throw new Error('Failed');
      setSubmitState('success');
      setSubmitMsg('Thank you for reaching out. Our café team will reply shortly.');
      announce('Your message was sent.');
      reset();
    } catch {
      setSubmitState('error');
      setSubmitMsg('We could not send your message. Please email us directly.');
      announce('Message failed to send.');
    }
  };

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-cream py-[72px] sm:py-[96px] lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="visit-heading"
          title="Visit and contact"
          subtitle="Drop by the espresso bar for takeaway coffee or fresh beans, or send us a note below."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Address, Hours + Live Status, Click-to-load Map */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-caramel mt-0.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <p className="font-medium text-espresso">{SITE_CONFIG.address.line1}</p>
                  <p className="text-muted text-[0.94rem]">{SITE_CONFIG.address.line2}</p>
                  <a
                    href={SITE_CONFIG.address.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-caramel hover:text-caramel-hover"
                  >
                    <span>Get directions</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-caramel shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-espresso hover:text-caramel transition-colors text-[0.95rem]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-caramel shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-espresso hover:text-caramel transition-colors text-[0.95rem]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            {/* Weekly hours table with live status in cafe timezone */}
            <div className="rounded-[14px] border border-latte bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-latte">
                <h3 className="text-[1.05rem] font-medium text-espresso">Weekly hours</h3>
                <div className="text-[0.85rem] font-medium text-espresso">
                  <span className={openStatus.isOpen ? 'text-[#3F6B43]' : 'text-[#8C4A33]'}>
                    {openStatus.label}
                  </span>
                  <span className="text-muted font-normal"> · {openStatus.detail}</span>
                </div>
              </div>
              <table className="w-full mt-2 text-[0.9rem] tabular-nums">
                <caption className="sr-only">
                  Morrow Cup opening hours ({SITE_CONFIG.timezone})
                </caption>
                <tbody>
                  {SITE_CONFIG.hours.map((row) => {
                    const isToday = row.dayIndex === openStatus.currentDayIndex;
                    return (
                      <tr
                        key={row.day}
                        className={`border-b border-latte/60 last:border-b-0 ${
                          isToday ? 'font-medium text-espresso' : 'text-muted'
                        }`}
                      >
                        <th scope="row" className="py-2.5 text-left font-inherit">
                          {row.day}
                          {isToday && (
                            <span className="ml-2 text-[12px] font-normal text-caramel">
                              Today
                            </span>
                          )}
                        </th>
                        <td className="py-2.5 text-right">{formatHoursRange(row)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="mt-3 text-[12px] text-muted">
                Local café time ({SITE_CONFIG.timezone}): {openStatus.currentTimeFormatted}
              </p>
            </div>

            {/* Click-to-load interactive map (privacy & LCP friendly) */}
            <div className="overflow-hidden rounded-[14px] border border-latte bg-white">
              {!mapLoaded ? (
                <div className="flex flex-col items-center justify-center px-6 py-12 text-center bg-[#F6ECE0]">
                  <MapPin className="h-7 w-7 text-caramel mb-3" strokeWidth={1.6} aria-hidden="true" />
                  <p className="font-medium text-espresso">
                    {SITE_CONFIG.address.line1}, Bengaluru
                  </p>
                  <p className="mt-1 text-[0.85rem] text-muted">
                    {SITE_CONFIG.address.coordinates} · Interactive map loads only when requested.
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setMapLoaded(true)}
                    className="mt-5"
                  >
                    Load interactive map
                  </Button>
                </div>
              ) : (
                <div className="aspect-[16/10] w-full bg-cream">
                  <iframe
                    title="Map showing Morrow Cup location"
                    src={SITE_CONFIG.address.embedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-6 rounded-[16px] border border-latte bg-white p-6 sm:p-8">
            <h3 className="text-[1.35rem] font-medium text-espresso">Send us a message</h3>
            <p className="mt-1.5 text-[0.9rem] text-muted">
              Ask about beans, catering, dietary details, or a visit to the café.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
              {/* Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <Field id="contact-name" label="Your name" required error={errors.name?.message}>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Sharma"
                  disabled={submitState === 'submitting'}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={INPUT_CLASSES}
                  {...register('name')}
                />
              </Field>

              <Field id="contact-email" label="Email address" required error={errors.email?.message}>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  disabled={submitState === 'submitting'}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={INPUT_CLASSES}
                  {...register('email')}
                />
              </Field>

              <Field id="contact-topic" label="Topic" required error={errors.topic?.message}>
                <select
                  id="contact-topic"
                  disabled={submitState === 'submitting'}
                  aria-invalid={errors.topic ? 'true' : 'false'}
                  className={INPUT_CLASSES}
                  {...register('topic')}
                >
                  {SITE_CONFIG.contactTopics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                id="contact-message"
                label="Message"
                required
                error={errors.message?.message}
                hint={`${messageValue.length} / 1000 characters`}
              >
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell us how we can help..."
                  disabled={submitState === 'submitting'}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                  className={`${INPUT_CLASSES} resize-y min-h-[132px]`}
                  {...register('message')}
                />
              </Field>

              <Button
                type="submit"
                disabled={submitState === 'submitting'}
                withArrow
                className="w-full sm:w-auto"
              >
                {submitState === 'submitting' ? 'Sending...' : 'Send message'}
              </Button>

              {submitMsg && (
                <p
                  role="status"
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-[0.9rem] font-medium ${
                    submitState === 'error'
                      ? 'bg-[#FDF0ED] text-[#9B3B2E]'
                      : 'bg-cream text-espresso border border-latte'
                  }`}
                >
                  {submitState !== 'error' && (
                    <CheckCircle2 className="h-4 w-4 text-caramel shrink-0" aria-hidden="true" />
                  )}
                  <span>{submitMsg}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
