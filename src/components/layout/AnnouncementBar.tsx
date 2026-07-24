'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ANNOUNCEMENT } from '@/lib/data';

function getInitialVisibility(): boolean {
  if (typeof window === 'undefined') return true;
  return sessionStorage.getItem('announcement-dismissed') !== 'true';
}

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(getInitialVisibility);

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
    sessionStorage.setItem('announcement-dismissed', 'true');
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="relative z-[60] w-full overflow-hidden solar-gradient"
          role="banner"
          aria-label="Announcement"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-6">
            {/* Text + CTA */}
            <div className="flex flex-1 items-center gap-2 overflow-hidden sm:justify-center">
              <p className="whitespace-nowrap text-xs font-semibold text-solar-dark sm:text-sm">
                {ANNOUNCEMENT.text}
              </p>
              <a
                href={ANNOUNCEMENT.href}
                className="inline-flex shrink-0 items-center rounded-full bg-solar-dark px-3 py-0.5 text-xs font-bold text-white transition-colors hover:bg-solar-dark/90 sm:text-sm"
              >
                {ANNOUNCEMENT.cta}
              </a>
            </div>

            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="shrink-0 rounded-full p-1 text-solar-dark/70 transition-colors hover:bg-solar-dark/10 hover:text-solar-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-solar-dark"
              aria-label="Dismiss announcement"
            >
              <X className="size-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
