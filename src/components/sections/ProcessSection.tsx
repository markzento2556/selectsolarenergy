'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  MessageSquare,
  PencilRuler,
  Wrench,
  PlugZap,
  type LucideIcon,
} from 'lucide-react';
import { PROCESS_STEPS } from '@/lib/data';

// ── Icon Mapping ─────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  PencilRuler,
  Wrench,
  PlugZap,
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

const stepVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.2,
      ease: 'easeOut',
    },
  }),
};

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: (index: number) => ({
    scaleX: 1,
    transition: {
      duration: 0.6,
      delay: index * 0.2 + 0.3,
      ease: 'easeOut',
    },
  }),
};

const verticalLineVariants = {
  hidden: { scaleY: 0 },
  visible: (index: number) => ({
    scaleY: 1,
    transition: {
      duration: 0.5,
      delay: index * 0.25 + 0.3,
      ease: 'easeOut',
    },
  }),
};

// ── Step Card Component ──────────────────────────────────────
interface StepCardProps {
  step: string;
  title: string;
  description: string;
  icon: string;
  index: number;
  isInView: boolean;
  isLast: boolean;
}

function StepCard({ step, title, description, icon, index, isInView, isLast }: StepCardProps) {
  const Icon = iconMap[icon] ?? MessageSquare;
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* ── Mobile: Vertical Layout ── */}
      <div className="flex md:hidden">
        <div className="flex flex-col items-center">
          {/* Step circle */}
          <motion.div
            className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-white shadow-lg shadow-amber-500/10"
            custom={index}
            variants={prefersReducedMotion ? undefined : stepVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <Icon className="h-7 w-7 text-amber-500" strokeWidth={1.8} />
          </motion.div>

          {/* Vertical connecting line */}
          {!isLast && (
            <motion.div
              className="h-16 w-0.5 origin-top bg-gradient-to-b from-amber-400 to-amber-300/40"
              custom={index}
              variants={prefersReducedMotion ? undefined : verticalLineVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              aria-hidden="true"
            />
          )}
        </div>

        {/* Step content */}
        <motion.div
          className="ml-6 pb-10"
          custom={index}
          variants={prefersReducedMotion ? undefined : stepVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="mb-1 inline-block text-sm font-bold text-amber-500">
            Step {step}
          </span>
          <h3 className="mb-2 font-heading text-xl font-bold text-solar-dark">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-500">
            {description}
          </p>
        </motion.div>
      </div>

      {/* ── Desktop: Horizontal Layout ── */}
      <div className="hidden md:flex md:flex-1 md:flex-col md:items-center">
        {/* Step circle */}
        <motion.div
          className="relative z-10 flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-white shadow-lg shadow-amber-500/10 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/20 hover:border-amber-500"
          custom={index}
          variants={prefersReducedMotion ? undefined : stepVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          role="listitem"
          aria-label={`Step ${step}: ${title}`}
        >
          <Icon className="h-8 w-8 text-amber-500 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />
        </motion.div>

        {/* Step content below circle */}
        <motion.div
          className="mt-6 text-center"
          custom={index}
          variants={prefersReducedMotion ? undefined : stepVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="mb-2 inline-block text-sm font-bold text-amber-500">
            Step {step}
          </span>
          <h3 className="mb-2 font-heading text-lg font-bold text-solar-dark">
            {title}
          </h3>
          <p className="max-w-[220px] text-sm leading-relaxed text-slate-500">
            {description}
          </p>
        </motion.div>
      </div>
    </>
  );
}

// ── Main Section Component ───────────────────────────────────
export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 md:py-28"
      aria-labelledby="process-heading"
    >
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-amber-100/30 blur-[100px]" />
        <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-amber-50/40 blur-[80px]" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center md:mb-20"
          variants={prefersReducedMotion ? undefined : headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="mb-3 inline-block rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-600">
            Our Process
          </span>
          <h2
            id="process-heading"
            className="font-heading text-3xl font-bold tracking-tight text-solar-dark sm:text-4xl lg:text-5xl"
          >
            How We{' '}
            <span className="solar-gradient-text">Work</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500 md:text-lg">
            From consultation to activation, a seamless solar journey
          </p>
        </motion.div>

        {/* ── Desktop: Horizontal Timeline ── */}
        <div className="hidden md:block" role="list" aria-label="Our solar installation process">
          <div className="relative flex items-start justify-between">
            {/* Horizontal connecting line behind circles */}
            <div className="absolute left-[10%] right-[10%] top-10 z-0 h-0.5 bg-gradient-to-r from-amber-400 via-amber-400 to-amber-300/40" aria-hidden="true">
              {/* Animated fill segments */}
              {PROCESS_STEPS.map((_, index) => (
                <motion.div
                  key={`line-${index}`}
                  className="absolute top-0 h-full origin-left bg-amber-400"
                  style={{
                    left: `${(index / (PROCESS_STEPS.length - 1)) * 100}%`,
                    width: `${100 / (PROCESS_STEPS.length - 1)}%`,
                  }}
                  custom={index}
                  variants={prefersReducedMotion ? undefined : lineVariants}
                  initial="hidden"
                  animate={isInView ? 'visible' : 'hidden'}
                />
              ))}
            </div>

            {/* Step cards */}
            {PROCESS_STEPS.map((item, index) => (
              <StepCard
                key={item.step}
                step={item.step}
                title={item.title}
                description={item.description}
                icon={item.icon}
                index={index}
                isInView={isInView}
                isLast={index === PROCESS_STEPS.length - 1}
              />
            ))}
          </div>
        </div>

        {/* ── Mobile: Vertical Timeline ── */}
        <div className="md:hidden" role="list" aria-label="Our solar installation process">
          {PROCESS_STEPS.map((item, index) => (
            <StepCard
              key={item.step}
              step={item.step}
              title={item.title}
              description={item.description}
              icon={item.icon}
              index={index}
              isInView={isInView}
              isLast={index === PROCESS_STEPS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
