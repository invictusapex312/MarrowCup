import { useEffect } from 'react';
import { Cup } from '../components/packaging/Cup';
import { LinkButton } from '../components/ui/Button';
import { applyRouteSeo } from '../lib/seo';

export default function NotFoundPage() {
  useEffect(() => {
    applyRouteSeo({
      title: 'Page Not Found — Morrow Cup',
      description: 'The page you are looking for could not be found. Browse our coffee menu or return home.',
      path: '/404',
    });
  }, []);

  return (
    <section className="bg-cream pt-32 pb-28 min-h-[75vh] flex items-center">
      <div className="mx-auto max-w-[680px] px-5 sm:px-8 text-center">
        <div className="mx-auto h-[180px] w-[180px] rounded-full bg-latte/70 flex items-center justify-center mb-8">
          <Cup
            accent="peach"
            lidColor="espresso"
            productName="Empty takeaway cup"
            label="404"
            className="w-[116px] h-auto rotate-[12deg]"
          />
        </div>
        <p className="text-[0.875rem] font-medium text-caramel tracking-[0.06em]">
          Error 404
        </p>
        <h1
          className="mt-2 font-medium text-espresso tracking-[-0.02em]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}
        >
          We spilled this page
        </h1>
        <p className="mt-4 text-muted text-[1rem] leading-relaxed max-w-[42ch] mx-auto">
          The link you followed may have moved or been mistyped. Let&apos;s pour you back onto the right path.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <LinkButton to="/" withArrow>
            Back to home
          </LinkButton>
          <LinkButton to="/menu" variant="secondary">
            Explore menu
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
