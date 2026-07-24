'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { SERVICE_AREAS, SITE_CONFIG } from '@/lib/data';

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------
const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.3,
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
    },
  },
};

const mapVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay: 0.4 },
  },
};

// ---------------------------------------------------------------------------
// Location Tag Component
// ---------------------------------------------------------------------------
interface LocationTagProps {
  location: string;
  index: number;
}

function LocationTag({ location, index }: LocationTagProps) {
  return (
    <motion.div
      variants={tagVariants}
      className="group inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:bg-solar hover:text-white hover:border-solar hover:shadow-md hover:shadow-amber-200/50 cursor-default"
      role="listitem"
    >
      <MapPin className="size-3.5 shrink-0 text-solar transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
      <span>{location}</span>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Decorative Map Placeholder
// ---------------------------------------------------------------------------
function MapPlaceholder() {
  return (
    <motion.div
      variants={mapVariants}
      className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-amber-50 via-white to-emerald-50 shadow-lg"
    >
      {/* Map visual placeholder */}
      <div className="relative flex flex-col items-center justify-center px-6 py-10 sm:py-14">
        {/* Pulsing center pin */}
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span className="absolute inline-flex h-20 w-20 rounded-full bg-amber-400/20 animate-ping" />
            <span className="absolute inline-flex h-14 w-14 rounded-full bg-amber-400/30" />
          </div>
          <div className="relative flex size-14 items-center justify-center rounded-full bg-solar text-white shadow-lg shadow-amber-300/40">
            <Navigation className="size-6" aria-hidden="true" />
          </div>
        </div>

        {/* Location text */}
        <h3 className="font-heading text-lg font-bold text-gray-900 text-center">
          {SITE_CONFIG.address.split(',')[0]}
        </h3>
        <p className="mt-1 text-sm text-gray-500 text-center">
          Lahore, Pakistan
        </p>

        {/* Coverage radius rings (decorative) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
          <div className="size-48 rounded-full border border-amber-200/40" />
          <div className="absolute size-72 rounded-full border border-amber-200/20 sm:size-80" />
        </div>

        {/* CTA link to Google Maps */}
        <a
          href={SITE_CONFIG.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-solar-dark px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-gray-800 hover:shadow-lg active:scale-[0.97]"
          aria-label="Open our location in Google Maps"
        >
          <MapPin className="size-4" aria-hidden="true" />
          View on Google Maps
        </a>
      </div>

      {/* Subtle bottom gradient */}
      <div
        className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-amber-50/80 to-transparent"
        aria-hidden="true"
      />
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// ServiceAreaSection
// ---------------------------------------------------------------------------
export default function ServiceAreaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="service-area"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] py-20 md:py-28"
      aria-labelledby="service-area-heading"
    >
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute -right-48 top-1/4 h-96 w-96 rounded-full bg-amber-100 blur-3xl" />
        <div className="absolute -left-48 bottom-1/4 h-96 w-96 rounded-full bg-emerald-100 blur-3xl" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
          variants={headingVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700">
            Coverage
          </span>
          <h2
            id="service-area-heading"
            className="font-heading text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
          >
            Areas We{' '}
            <span className="solar-gradient-text">Serve</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-500 md:text-lg">
            Providing solar solutions across Lahore and surrounding areas
          </p>
        </motion.div>

        {/* Content Grid: Location Tags + Map */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12 items-start">
          {/* Location Tags (left, wider) */}
          <motion.div
            className="lg:col-span-3"
            variants={containerVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="flex flex-wrap gap-3" role="list" aria-label="Service areas">
              {SERVICE_AREAS.map((location, index) => (
                <LocationTag
                  key={location}
                  location={location}
                  index={index}
                />
              ))}
            </div>

            {/* Additional info below tags */}
            <motion.p
              className="mt-6 text-sm text-gray-400"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1, duration: 0.5 }}
            >
              Don&apos;t see your area? Contact us, we may still be able to help!
            </motion.p>
          </motion.div>

          {/* Map Placeholder (right, narrower) */}
          <motion.div
            className="lg:col-span-2"
            variants={mapVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate={isInView ? 'visible' : 'hidden'}
          >
            <MapPlaceholder />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
