import { ArrowUp } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/packaging/BrandLogo';
import { SITE_CONFIG } from '../../content/site';
import { formatHoursRange } from '../../lib/format';

export function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeSocials = SITE_CONFIG.socials.filter((s) => s.url.trim().length > 0);

  const handleHashNav = (hashId: string) => {
    if (pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 180);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-cream/15">
          {/* Brand column */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-latte focus-visible:outline-offset-4">
              <BrandLogo tone="light" showTagline size="lg" />
            </Link>
            <p className="mt-4 max-w-xs text-[0.92rem] leading-relaxed text-cream/75">
              Small-batch roasted beans and freshly poured takeaway drinks crafted for brighter everyday mornings.
            </p>
            <p className="mt-4 text-[0.875rem] text-cream/70">
              {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[0.9rem] font-medium text-cream mb-4">Explore</h3>
            <ul className="space-y-2.5 text-[0.9rem] text-cream/75">
              <li>
                <Link to="/" className="hover:text-latte transition-colors inline-flex min-h-[32px] items-center">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-latte transition-colors inline-flex min-h-[32px] items-center">
                  Full menu
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleHashNav('story')}
                  className="hover:text-latte transition-colors cursor-pointer inline-flex min-h-[32px] items-center"
                >
                  Our story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleHashNav('visit')}
                  className="hover:text-latte transition-colors cursor-pointer inline-flex min-h-[32px] items-center"
                >
                  Visit &amp; contact
                </button>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-latte transition-colors inline-flex min-h-[32px] items-center">
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours summary */}
          <div className="md:col-span-5">
            <h3 className="text-[0.9rem] font-medium text-cream mb-4">Opening hours</h3>
            <ul className="space-y-1.5 text-[0.875rem] text-cream/75 tabular-nums">
              {SITE_CONFIG.hours.map((row) => (
                <li key={row.day} className="flex items-center justify-between border-b border-cream/10 py-1.5">
                  <span>{row.day}</span>
                  <span className={row.closed ? 'text-cream/55' : 'text-cream/90'}>
                    {formatHoursRange(row)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.85rem] text-cream/70">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Working sample brand.</span>
            {activeSocials.length > 0 && (
              <div className="flex items-center gap-4">
                {activeSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-latte transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/25 px-5 text-[0.85rem] font-medium text-cream hover:bg-cream hover:text-espresso transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
