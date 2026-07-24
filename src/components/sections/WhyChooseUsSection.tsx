'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Award,
  Star,
  Settings,
  Eye,
  Users,
  Headphones,
  Clock,
  TrendingDown,
  type LucideIcon,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '@/lib/data';

// ── Icon Mapping ─────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  Award,
  Star,
  Settings,
  Eye,
  Users,
  HeadphonesIcon: Headphones,
  Clock,
  TrendingDown,
};

// ── Animation Variants ───────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

// ── Feature Card Component ───────────────────────────────────
function FeatureCard({ item }: { item: (typeof WHY_CHOOSE_US)[number] }) {
  const Icon = iconMap[item.icon] ?? Star;

  return (
    <motion.div variants={cardVariants}>
      <div
        className="group relative flex flex-col items-center rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-amber-400/40 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(245,158,11,0.08)]"
        role="article"
        aria-label={item.title}
      >
        {/* Icon */}
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 transition-all duration-300 group-hover:bg-amber-500/20 group-hover:shadow-[0_0_24px_rgba(245,158,11,0.25)]">
          <Icon
            className="h-7 w-7 text-amber-400 transition-transform duration-300 group-hover:scale-110"
            strokeWidth={1.8}
          />
        </div>

        {/* Title */}
        <h3 className="mb-2 font-heading text-lg font-bold text-white">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-gray-300">
          {item.description}
        </p>

        {/* Subtle amber glow on hover */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 70%)',
          }}
        />
      </div>
    </motion.div>
  );
}

// ── Main Section Component ───────────────────────────────────
export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0F172A] py-20 md:py-28"
      aria-labelledby="why-us-heading"
    >
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Subtle radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.06)_0%,transparent_50%)]" />
        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="mb-3 inline-block rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
            Why Us
          </span>
          <h2
            id="why-us-heading"
            className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Why Choose{' '}
            <span className="solar-gradient-text">Select Solar Energy</span>?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-400 md:text-lg">
            Your trusted partner for reliable, efficient, and cost-effective
            solar solutions
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          role="list"
          aria-label="Reasons to choose Select Solar Energy"
        >
          {WHY_CHOOSE_US.map((item) => (
            <div key={item.title} role="listitem">
              <FeatureCard item={item} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
