'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Home,
  Building2,
  Factory,
  Zap,
  Globe,
  Mountain,
  Cpu,
  Gauge,
  BatteryCharging,
  Shield,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

// ── Icon Mapping ─────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  Factory,
  Zap,
  Globe,
  Mountain,
  Cpu,
  Gauge,
  Meter: Gauge, // alias - Meter was renamed to Gauge in lucide-react
  BatteryCharging,
  Shield,
};

// ── Animation Variants ───────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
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

// ── Service Card Component ───────────────────────────────────
function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const Icon = iconMap[service.icon] ?? Zap;

  return (
    <motion.div variants={cardVariants}>
      <Card
        className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white py-0 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-500/10"
        role="article"
        aria-label={service.title}
      >
        {/* Icon Area */}
        <div className="px-6 pt-6">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50 transition-all duration-300 group-hover:bg-amber-100 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            <Icon
              className="h-7 w-7 text-amber-500 transition-transform duration-300 group-hover:scale-110"
              strokeWidth={1.8}
            />
          </div>
        </div>

        <CardContent className="space-y-3 px-6 pt-0 pb-4">
          {/* Title */}
          <h3 className="font-heading text-lg font-bold text-gray-900">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-sm leading-relaxed text-gray-500">
            {service.description}
          </p>

          {/* Features */}
          {service.features && service.features.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Key features">
              {service.features.map((feature) => (
                <li key={feature}>
                  <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* Learn More Link */}
          <Link
            href={service.href}
            className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-700"
            aria-label={`Learn more about ${service.title}`}
          >
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </CardContent>

        {/* Image Thumbnail */}
        {service.image && (
          <div className="relative h-36 w-full overflow-hidden bg-gray-100">
            <Image
              src={service.image}
              alt={`${service.title} - solar energy solution`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Gradient overlay at top of image */}
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/60 to-transparent" />
          </div>
        )}
      </Card>
    </motion.div>
  );
}

// ── Main Section Component ───────────────────────────────────
export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] py-20 md:py-28"
      aria-labelledby="services-heading"
    >
      {/* Subtle decorative background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      >
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-200 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-emerald-100 blur-3xl" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <span className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700">
            What We Offer
          </span>
          <h2
            id="services-heading"
            className="font-heading text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
          >
            Our{' '}
            <span className="solar-gradient-text">Solar</span>{' '}
            Solutions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-500 md:text-lg">
            Comprehensive solar energy services tailored for every need
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          role="list"
          aria-label="Solar energy services"
        >
          {SERVICES.map((service, index) => (
            <div key={service.title} role="listitem">
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
