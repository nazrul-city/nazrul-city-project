'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { PUBLIC_NAV_ITEMS, SITE_CONFIG } from '@/config/site';
import { useHideOnScrollDown } from '@/hooks/use-hide-on-scroll-down';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import { resolvePublicHref } from '@/utils/public-href';
import Image from 'next/image';

const MOBILE_MENU_ID = 'mobile-menu';

/** Shared look for the two stacked menu icons (hamburger and close). */
const MENU_ICON_CLASS_NAME =
  'absolute inset-0 size-5 transition-[rotate,scale,opacity] duration-(--motion-duration-base) ease-out-soft';

function isNavItemActive(
  href: string,
  pathname: string,
  isHome: boolean,
  activeSection: string
): boolean {
  if (href.startsWith('#')) {
    return isHome && activeSection === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isMobile = useIsMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const isNavbarHidden = useHideOnScrollDown(isMobile && !isMobileMenuOpen);
  const contactHref = resolvePublicHref('#contact', isHome);

  // Observe sections on scroll to update active nav link
  useEffect(() => {
    if (!isHome) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const sectionHref = `#${entry.target.id}`;

          if (entry.isIntersecting) {
            setActiveSection(sectionHref);
            continue;
          }

          // Sections without a nav link (FAQ, partners, contact) are not observed,
          // so clear the highlight when the active section scrolls out of view.
          setActiveSection((current) => (current === sectionHref ? '' : current));
        }
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    PUBLIC_NAV_ITEMS.forEach(({ href }) => {
      if (!href.startsWith('#')) {
        return;
      }

      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  function handleNavLinkClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    setActiveSection(href);
    setIsMobileMenuOpen(false);

    // Same-hash clicks do not change the URL, so the browser will not scroll again.
    // On the home page, scroll the section into view ourselves every time.
    if (!href.startsWith('#') || !isHome) {
      return;
    }

    const section = document.querySelector(href);

    if (!(section instanceof HTMLElement)) {
      return;
    }

    event.preventDefault();
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (window.location.hash !== href) {
      window.history.replaceState(null, '', href);
    }
  }

  function handleToggleMobileMenu() {
    setIsMobileMenuOpen((isOpen) => !isOpen);
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 w-full border-b border-border/50 bg-muted transition-transform duration-300 ease-out md:translate-y-0',
        isNavbarHidden ? '-translate-y-full' : 'translate-y-0'
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 md:px-6 lg:px-8">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="group flex items-center gap-1 text-foreground transition-opacity hover:opacity-90"
        >
          {/* Logo image swaps automatically based on theme */}
          <span className="relative size-16 shrink-0 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/images/nc-logo.png"
              alt=""
              fill
              sizes="64px"
              className="hidden object-contain dark:block"
              priority
            />
            <Image
              src="/images/nc-logo-dark.png"
              alt="Nazrul City"
              fill
              sizes="64px"
              className="object-contain dark:hidden"
              priority
            />
          </span>
          <div className="flex flex-col">
            <span className="font-heading text-sm font-bold text-primary md:text-base">
              {SITE_CONFIG.name}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <span>{SITE_CONFIG.tagline}</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links with Underline */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Main Navigation">
          {PUBLIC_NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.href, pathname, isHome, activeSection);
            return (
              <Link
                key={item.href}
                href={resolvePublicHref(item.href, isHome)}
                onClick={(event) => handleNavLinkClick(event, item.href)}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'group relative px-3 py-2 text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'font-semibold text-foreground'
                    : 'text-muted-foreground hover:text-accent-foreground'
                )}
              >
                <span>{item.label}</span>
                {/* Active Underline Indicator */}
                <span
                  className={cn(
                    'absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-primary transition-all duration-300 ease-out',
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-50 group-hover:opacity-40'
                  )}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA, Theme Toggle & Mobile Button */}
        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />

          <Link
            href={contactHref}
            onClick={(event) => handleNavLinkClick(event, '#contact')}
            className={cn(buttonVariants({ size: 'sm' }), 'hidden gap-1.5 md:inline-flex')}
          >
            <span>যোগাযোগ করুন</span>
            {/* <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /> */}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={handleToggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex size-9 items-center justify-center rounded-lg border border-border/50 text-foreground transition-colors hover:bg-muted md:hidden"
          >
            {/* Both icons stay mounted and cross-fade with a quarter turn, instead of swapping instantly. */}
            <span className="relative size-5" aria-hidden="true">
              <Menu
                className={cn(
                  MENU_ICON_CLASS_NAME,
                  isMobileMenuOpen && 'scale-50 rotate-90 opacity-0'
                )}
              />
              <X
                className={cn(
                  MENU_ICON_CLASS_NAME,
                  !isMobileMenuOpen && 'scale-50 -rotate-90 opacity-0'
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/*
        Mobile Menu Dropdown: always mounted so it can animate both ways.
        Height animates from 0fr to 1fr (a CSS grid trick that works without knowing the real height).
        `inert` keeps the closed menu out of Tab order and screen readers.
      */}
      <div
        id={MOBILE_MENU_ID}
        inert={!isMobileMenuOpen}
        className={cn(
          'grid transition-[grid-template-rows,opacity,box-shadow] duration-(--motion-duration-base) ease-out-soft md:hidden',
          isMobileMenuOpen ? 'grid-rows-[1fr] opacity-100 shadow-2xl' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border/50 bg-background/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-md flex-col gap-4 p-6">
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {PUBLIC_NAV_ITEMS.map((item) => {
                  const isActive = isNavItemActive(item.href, pathname, isHome, activeSection);
                  return (
                    <Link
                      key={item.href}
                      href={resolvePublicHref(item.href, isHome)}
                      onClick={(event) => handleNavLinkClick(event, item.href)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'group relative flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-muted font-semibold text-foreground'
                          : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                      )}
                    >
                      <div className="relative flex flex-col">
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="mt-1 h-0.5 w-6 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <ArrowUpRight
                        className={cn(
                          'size-4 transition-transform',
                          isActive
                            ? 'translate-x-0.5 -translate-y-0.5 text-primary'
                            : 'text-muted-foreground'
                        )}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="flex flex-col gap-3 pt-2">
                <Link
                  href={contactHref}
                  onClick={(event) => handleNavLinkClick(event, '#contact')}
                  className={cn(buttonVariants({ size: 'lg' }), 'w-full justify-center gap-2')}
                >
                  <span>যোগাযোগ করুন</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
