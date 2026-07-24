'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, ArrowRight, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/lib/data';

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative overflow-hidden bg-solar-dark py-20 md:py-28"
    >
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Amber gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-amber-600/5" />

        {/* Animated sun rays */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 0.15, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute -right-20 -top-20 size-80 rounded-full bg-amber-400 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 0.08, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          className="absolute -bottom-20 -left-20 size-80 rounded-full bg-amber-400 blur-3xl"
        />

        {/* Decorative solar dots */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-[10%] top-[20%] size-2 rounded-full bg-amber-400" />
          <div className="absolute left-[30%] top-[60%] size-1.5 rounded-full bg-amber-400" />
          <div className="absolute left-[70%] top-[30%] size-2.5 rounded-full bg-amber-400" />
          <div className="absolute left-[85%] top-[70%] size-1.5 rounded-full bg-amber-400" />
          <div className="absolute left-[50%] top-[15%] size-1 rounded-full bg-amber-400" />
          <div className="absolute left-[20%] top-[80%] size-2 rounded-full bg-amber-400" />
        </div>
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Sun icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0, rotate: -180 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-8 inline-flex size-16 items-center justify-center rounded-full bg-amber-500/20 sm:size-20"
          >
            <Sun className="size-8 text-amber-400 sm:size-10" />
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
          >
            Ready to Switch to{' '}
            <span className="solar-gradient-text">Solar?</span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="mx-auto mt-4 max-w-2xl text-lg text-slate-300 sm:text-xl"
          >
            Join hundreds of satisfied customers saving money with clean energy
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="h-13 bg-amber-500 px-8 text-base font-semibold text-white hover:bg-amber-600"
            >
              <a href="#contact">
                Get Free Consultation
                <ArrowRight className="size-4" />
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              className="h-13 bg-solar-green px-8 text-base font-semibold text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/25"
            >
              <a href={SITE_CONFIG.phoneHref}>
                <Phone className="size-4" />
                Call Now
              </a>
            </Button>
          </motion.div>

          {/* Trust indicator */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
            className="mt-8 text-sm text-slate-400"
          >
            1100+ installations &bull; 99% client satisfaction &bull; 6 years experience
          </motion.p>
        </div>
      </div>
    </section>
  );
}
