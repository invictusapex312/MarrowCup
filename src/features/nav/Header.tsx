import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/packaging/BrandLogo';
import { SITE_CONFIG } from '../../content/site';
import { useStore } from '../../hooks/useStore';
import { MOTION_EASE } from '../../styles/motion';

export function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    totalCount,
    favoritesCount,
    openSearch,
    openOrderDrawer,
    openFavoritesDrawer,
    orderIconRef,
    orderBounceKey,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown on click outside / Escape
  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdownOpen]);

  // Lock body scroll & focus trap for mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => mobileCloseRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const panel = document.getElementById('mobile-nav-dialog');
        if (!panel) return;
        const focusables = panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const handleHashNav = (hashId: string) => {
    setMobileOpen(false);
    if (pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 180);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solidBar = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,padding] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          solidBar
            ? 'bg-cream/95 backdrop-blur-sm border-b border-latte/80 py-2.5'
            : 'bg-transparent border-b border-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          {/* Left: Script logo + tiny "coffee shop" line */}
          <Link
            to="/"
            aria-label={`${SITE_CONFIG.brandName} home`}
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-caramel focus-visible:outline-offset-4"
          >
            <BrandLogo tone="dark" showTagline size={solidBar ? 'sm' : 'md'} />
          </Link>

          {/* Center: Navigation links (Home, Menu dropdown, Our Story, Contact) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[0.92rem] font-medium text-espresso/85"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-caramel ${
                pathname === '/' ? 'text-caramel' : ''
              }`}
            >
              Home
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((o) => !o)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-caramel min-h-[44px] ${
                  pathname.startsWith('/menu') ? 'text-caramel' : ''
                }`}
              >
                <span>Menu</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: MOTION_EASE }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-52 rounded-2xl bg-white border border-latte p-2"
                  >
                    {SITE_CONFIG.menuDropdownCategories.map((cat) => (
                      <Link
                        key={cat.to}
                        to={cat.to}
                        role="menuitem"
                        onClick={() => setDropdownOpen(false)}
                        className="flex min-h-[42px] items-center rounded-xl px-3.5 text-[0.875rem] font-normal text-espresso hover:bg-cream hover:text-caramel transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => handleHashNav('story')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-caramel min-h-[44px]"
            >
              Our Story
            </button>

            <button
              type="button"
              onClick={() => handleHashNav('visit')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-caramel min-h-[44px]"
            >
              Contact
            </button>
          </nav>

          {/* Right: Search, Favorites, Order-list icons with counts (no login icon) */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => openSearch(e.currentTarget)}
              aria-label="Search menu"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-espresso hover:bg-latte/45 hover:text-caramel transition-colors cursor-pointer"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.7} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => openFavoritesDrawer(e.currentTarget)}
              aria-label={`Favorites (${favoritesCount})`}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-espresso hover:bg-latte/45 hover:text-caramel transition-colors cursor-pointer"
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.7} aria-hidden="true" />
              {favoritesCount > 0 && (
                <span className="absolute right-1.5 top-1.5 min-w-[18px] h-[18px] rounded-full bg-caramel px-1 text-[12px] leading-[18px] font-medium text-white text-center tabular-nums">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              ref={orderIconRef}
              key={orderBounceKey}
              type="button"
              onClick={(e) => openOrderDrawer(e.currentTarget)}
              aria-label={`Order list (${totalCount} items)`}
              className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full text-espresso hover:bg-latte/45 hover:text-caramel transition-colors cursor-pointer ${
                orderBounceKey > 0 ? 'animate-icon-bounce' : ''
              }`}
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.7} aria-hidden="true" />
              {totalCount > 0 && (
                <span className="absolute right-1.5 top-1.5 min-w-[18px] h-[18px] rounded-full bg-espresso px-1 text-[12px] leading-[18px] font-medium text-white text-center tabular-nums">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-espresso hover:bg-latte/45 transition-colors cursor-pointer ml-0.5"
            >
              <Menu className="h-[22px] w-[22px]" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen accessible mobile navigation menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="fixed inset-0 z-50 flex flex-col bg-cream px-6 py-5 md:hidden"
          >
            <div className="flex items-center justify-between">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo tone="dark" showTagline size="md" />
              </Link>
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  mobileTriggerRef.current?.focus();
                }}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-latte text-espresso cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-2" aria-label="Mobile links">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[52px] items-center border-b border-latte/70 text-[1.5rem] font-medium text-espresso"
              >
                Home
              </Link>
              <Link
                to="/menu"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[52px] items-center border-b border-latte/70 text-[1.5rem] font-medium text-espresso"
              >
                Menu
              </Link>
              <div className="flex flex-wrap gap-x-5 gap-y-1 py-2 border-b border-latte/70">
                {SITE_CONFIG.menuDropdownCategories.slice(1).map((cat) => (
                  <Link
                    key={cat.to}
                    to={cat.to}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[44px] inline-flex items-center text-[0.95rem] text-muted hover:text-caramel"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleHashNav('story')}
                className="flex min-h-[52px] items-center border-b border-latte/70 text-left text-[1.5rem] font-medium text-espresso cursor-pointer"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => handleHashNav('visit')}
                className="flex min-h-[52px] items-center border-b border-latte/70 text-left text-[1.5rem] font-medium text-espresso cursor-pointer"
              >
                Contact
              </button>
              <Link
                to="/privacy"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center text-[1rem] text-muted mt-2"
              >
                Privacy policy
              </Link>
            </nav>

            <div className="mt-auto pt-6 border-t border-latte text-[0.875rem] text-muted">
              <p className="text-espresso font-medium">{SITE_CONFIG.address.line1}</p>
              <p>{SITE_CONFIG.address.line2}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
