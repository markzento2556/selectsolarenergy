'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Banknote,
  ShieldCheck,
  Leaf,
  TrendingUp,
  BatteryFull,
  Receipt,
  type LucideIcon,
} from 'lucide-react';
import { BENEFITS } from '@/lib/data';

// ── Icon Mapping ─────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  Banknote,
  ShieldCheck,
  Leaf,
  TrendingUp,
  BatteryFull,
  Receipt,
};

// ── Animation Variants ───────────────────────────────────────
const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const benefitVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },
};

// ── Benefit Item Component ───────────────────────────────────
interface BenefitItemProps {
  icon: string;
  title: string;
  description: string;
  isLast: boolean;
}

function BenefitItem({ icon, title, description, isLast }: BenefitItemProps) {
  const Icon = iconMap[icon] ?? Banknote;

  return (
    <motion.div
      className="group flex items-start gap-4 py-5"
      variants={benefitVariants}
      role="listitem"
      aria-label={title}
    >
      {/* Icon in amber circle */}
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-amber-500/10 transition-all duration-300 group-hover:bg-amber-500/20 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]">
        <Icon
          className="h-6 w-6 text-amber-500 transition-transform duration-300 group-hover:scale-110"
          strokeWidth={1.8}
        />
      </div>

      {/* Text content */}
      <div className={`flex-1 ${!isLast ? 'border-b border-slate-100 pb-5' : ''}`}>
        <h3 className="mb-1 font-heading text-base font-bold text-solar-dark transition-colors duration-300 group-hover:text-amber-600">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// ── Parallax Image Component ─────────────────────────────────
function ParallaxImage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  return (
    <motion.div
      ref={containerRef}
      className="relative overflow-hidden rounded-2xl"
      variants={imageVariants}
    >
      {/* Main image */}
      <motion.div
        style={prefersReducedMotion ? {} : { y, scale }}
        className="aspect-[4/5] w-full"
      >
        <img
          src="/images/residential-solar.png"
          alt="Residential solar panel installation on a modern home"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Gradient overlay at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background: 'linear-gradient(to top, rgba(15,23,42,0.4) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Floating badge */}
      <motion.div
        className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-sm"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-solar-green/10">
            <TrendingUp className="h-5 w-5 text-solar-green" strokeWidth={2} />
          </div>
          <div>
            <p className="font-heading text-sm font-bold text-solar-dark">
              Save Up to 70%
            </p>
            <p className="text-xs text-slate-500">on your electricity bills</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main Section Component ───────────────────────────────────
export default function BenefitsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="benefits"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] py-20 md:py-28"
      aria-labelledby="benefits-heading"
    >
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-20 left-1/4 h-[400px] w-[400px] rounded-full bg-amber-100/20 blur-[100px]" />
        <div className="absolute -bottom-20 right-1/4 h-[350px] w-[350px] rounded-full bg-emerald-50/30 blur-[80px]" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
          variants={prefersReducedMotion ? undefined : headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="mb-3 inline-block rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-600">
            Benefits
          </span>
          <h2
            id="benefits-heading"
            className="font-heading text-3xl font-bold tracking-tight text-solar-dark sm:text-4xl lg:text-5xl"
          >
            Benefits of{' '}
            <span className="solar-gradient-text">Solar Energy</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500 md:text-lg">
            Discover why thousands are making the switch to clean, affordable power
          </p>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: Image with parallax */}
          <motion.div
            className="order-2 lg:order-1"
            variants={prefersReducedMotion ? undefined : imageVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <ParallaxImage />
          </motion.div>

          {/* Right: Benefit cards */}
          <motion.div
            className="order-1 lg:order-2"
            variants={prefersReducedMotion ? undefined : containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            role="list"
            aria-label="Benefits of solar energy"
          >
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-2 font-heading text-xl font-bold text-solar-dark">
                Why Go Solar?
              </h3>
              <p className="mb-6 text-sm text-slate-400">
                Solar energy offers financial, environmental, and energy security benefits
              </p>

              {BENEFITS.map((item, index) => (
                <BenefitItem
                  key={item.title}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  isLast={index === BENEFITS.length - 1}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
