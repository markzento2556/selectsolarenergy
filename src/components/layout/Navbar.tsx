'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Phone, Menu, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { SITE_CONFIG, NAV_LINKS, ANNOUNCEMENT } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Track scroll position for glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Intersection Observer for active section tracking
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      observerRef.current?.observe(section);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  // Smooth scroll handler
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navHeight = 80;
        const targetPosition =
          target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
      setMobileOpen(false);
    },
    []
  );

  return (
    <nav
      className={cn(
        'w-full transition-all duration-300',
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-sm'
          : 'bg-white/50 backdrop-blur-sm'
      )}
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="Select Solar Energy - Home"
        >
          <Image
            src="/logo-icon.png"
            alt="Select Solar Energy Logo"
            width={44}
            height={44}
            className="h-11 sm:h-12 w-auto drop-shadow-sm"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-[15px] sm:text-[17px] font-bold text-solar-dark">
              SELECT
            </span>
            <span className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.15em] uppercase">
              <span className="text-solar-green">SOLAR</span>
              <span className="text-solar-dark"> ENERGY</span>
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={cn(
                'relative px-3 py-2 text-sm font-medium transition-colors rounded-md',
                activeSection === link.href
                  ? 'text-solar'
                  : isScrolled
                    ? 'text-slate-700 hover:text-solar'
                    : 'text-slate-800 hover:text-solar'
              )}
              aria-current={activeSection === link.href ? 'page' : undefined}
            >
              {link.label}
              {activeSection === link.href && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-solar"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Desktop CTA Buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button
            asChild
            size="sm"
            className="bg-solar text-white shadow-md hover:bg-solar-hover"
          >
            <a
              href={ANNOUNCEMENT.href}
              onClick={(e) => handleNavClick(e, ANNOUNCEMENT.href)}
            >
              Get Free Consultation
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="icon"
            className={cn(
              'rounded-full border-solar text-solar hover:bg-solar hover:text-white',
              !isScrolled &&
                'border-slate-300 text-slate-700 hover:border-solar hover:text-solar'
            )}
          >
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label={`Call us at ${SITE_CONFIG.phone}`}
            >
              <Phone className="size-4" />
            </a>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            asChild
            variant="outline"
            size="icon"
            className="rounded-full border-solar text-solar hover:bg-solar hover:text-white sm:hidden"
          >
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label={`Call us at ${SITE_CONFIG.phone}`}
            >
              <Phone className="size-4" />
            </a>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  'hover:bg-solar/10',
                  !isScrolled && 'text-slate-800'
                )}
                aria-label="Open navigation menu"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-white p-0 sm:w-[350px]">
              <SheetHeader className="border-b px-6 py-4">
                <SheetTitle className="flex items-center gap-2">
                  <Image
                    src="/logo-icon.png"
                    alt="Select Solar Energy Logo"
                    width={36}
                    height={36}
                    className="h-9 w-auto"
                  />
                  <div className="flex flex-col leading-tight">
                    <span className="font-heading text-base font-bold text-solar-dark">
                      SELECT
                    </span>
                    <span className="font-heading text-[10px] font-semibold tracking-[0.15em] uppercase">
                      <span className="text-solar-green">SOLAR</span>
                      <span className="text-solar-dark"> ENERGY</span>
                    </span>
                  </div>
                </SheetTitle>
              </SheetHeader>

              {/* Mobile nav links */}
              <nav className="flex flex-col py-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.2 }}
                    className={cn(
                      'flex items-center justify-between px-6 py-3 text-sm font-medium transition-colors hover:bg-solar/5',
                      activeSection === link.href
                        ? 'text-solar bg-solar/5 border-r-2 border-solar'
                        : 'text-slate-700'
                    )}
                    aria-current={
                      activeSection === link.href ? 'page' : undefined
                    }
                  >
                    {link.label}
                    <ChevronRight className="size-4 text-slate-400" />
                  </motion.a>
                ))}
              </nav>

              {/* Mobile CTAs */}
              <div className="mt-auto space-y-3 border-t px-6 py-6">
                <Button
                  asChild
                  className="w-full bg-solar text-white shadow-md hover:bg-solar-hover"
                  size="lg"
                >
                  <a
                    href={ANNOUNCEMENT.href}
                    onClick={(e) => handleNavClick(e, ANNOUNCEMENT.href)}
                  >
                    Get Free Consultation
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-solar text-solar hover:bg-solar hover:text-white"
                  size="lg"
                >
                  <a href={SITE_CONFIG.phoneHref}>
                    <Phone className="mr-2 size-4" />
                    {SITE_CONFIG.phone}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
