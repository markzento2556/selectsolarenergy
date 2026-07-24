'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone, Sun, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HERO, SITE_CONFIG } from '@/lib/data';

// ---------------------------------------------------------------------------
// Animated counter hook
// ---------------------------------------------------------------------------
function useAnimatedCounter(target: number, duration = 2000, shouldStart: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, shouldStart]);

  return count;
}

// ---------------------------------------------------------------------------
// Stat item component
// ---------------------------------------------------------------------------
interface StatItemProps {
  value: string;
  label: string;
  index: number;
  shouldAnimate: boolean;
}

function StatItem({ value, label, index, shouldAnimate }: StatItemProps) {
  // Extract numeric part for animation
  const numericMatch = value.match(/(\d+)/);
  const numericValue = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const prefix = value.substring(0, numericMatch?.index ?? 0);
  const suffix = value.substring((numericMatch?.index ?? 0) + (numericMatch?.[0]?.length ?? 0));

  const animatedCount = useAnimatedCounter(numericValue, 2000 + index * 200, shouldAnimate);
  const prefersReducedMotion = useReducedMotion();

  const displayValue = prefersReducedMotion
    ? value
    : `${prefix}${animatedCount}${suffix}`;

  return (
    <motion.div
      className="flex flex-col items-center text-center px-3 py-3"
      initial={{ opacity: 0, y: 20 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
    >
      <span className="text-2xl sm:text-3xl font-bold font-heading text-solar">
        {displayValue}
      </span>
      <span className="text-xs sm:text-sm text-white/70 mt-1">{label}</span>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Floating particle component
// ---------------------------------------------------------------------------
interface FloatingParticleProps {
  x: string;
  y: string;
  size: number;
  delay: number;
  duration: number;
}

function FloatingParticle({ x, y, size, delay, duration }: FloatingParticleProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      className="absolute rounded-full bg-solar/30 pointer-events-none"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
      }}
      animate={{
        y: [0, -25, 0],
        opacity: [0.2, 0.6, 0.2],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------
const badgeVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.2 },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.4 },
  },
};

const subheadingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.6 },
  },
};

const buttonContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.8 },
  },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 1.1 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, delay: 0.3 },
  },
};

// ---------------------------------------------------------------------------
// Particles configuration
// ---------------------------------------------------------------------------
const particles: FloatingParticleProps[] = [
  { x: '10%', y: '20%', size: 8, delay: 0, duration: 6 },
  { x: '80%', y: '15%', size: 6, delay: 1, duration: 5 },
  { x: '70%', y: '70%', size: 10, delay: 2, duration: 7 },
  { x: '20%', y: '75%', size: 5, delay: 0.5, duration: 5.5 },
  { x: '50%', y: '10%', size: 7, delay: 1.5, duration: 6.5 },
  { x: '90%', y: '50%', size: 4, delay: 3, duration: 4.5 },
  { x: '30%', y: '40%', size: 6, delay: 2.5, duration: 5 },
  { x: '60%', y: '85%', size: 9, delay: 0.8, duration: 6 },
];

// ---------------------------------------------------------------------------
// Heading split — apply gradient to "Smart Solar Energy"
// ---------------------------------------------------------------------------
function HeroHeading() {
  const heading = HERO.heading; // "Power Your Future with Smart Solar Energy"
  const gradientPhrase = 'Smart Solar Energy';
  const parts = heading.split(gradientPhrase);

  return (
    <h1
      className="font-heading text-[34px] sm:text-5xl md:text-6xl lg:text-[64px] font-bold leading-tight tracking-tight text-white"
      style={{ textWrap: 'balance' } as React.CSSProperties}
    >
      {parts[0]}
      <span className="solar-gradient-text">{gradientPhrase}</span>
      {parts[1]}
    </h1>
  );
}

// ---------------------------------------------------------------------------
// HeroSection
// ---------------------------------------------------------------------------
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const statsInView = useInView(statsRef, { once: true, amount: 0.5 });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0"
          variants={imageVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <img
            src={HERO.image}
            alt="Solar energy installation by Select Solar Energy"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
        </motion.div>

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.65) 50%, rgba(15,23,42,0.4) 100%)',
          }}
        />

        {/* Subtle bottom fade for smooth section transition */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background: 'linear-gradient(to top, rgba(15,23,42,0.9) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
        {particles.map((particle, i) => (
          <FloatingParticle key={i} {...particle} />
        ))}
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          {/* Left side — Text content (60%) */}
          <div className="lg:col-span-3 flex flex-col gap-6 sm:gap-8">
            {/* Badge */}
            <motion.div variants={badgeVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
              <span className="inline-flex items-center gap-2 rounded-full bg-solar/20 border border-solar/30 px-4 py-1.5 text-sm font-medium text-solar">
                <Sun className="size-4" aria-hidden="true" />
                {HERO.badge}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={headingVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
              <HeroHeading />
            </motion.div>

            {/* Subheading */}
            <motion.p
              className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed"
              variants={subheadingVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {HERO.subheading}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={buttonContainerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              <motion.div variants={buttonVariants}>
                <Button
                  asChild
                  size="lg"
                  className="bg-solar hover:bg-solar-hover text-solar-dark font-semibold rounded-xl h-12 sm:h-14 px-6 sm:px-8 text-base shadow-lg shadow-solar/25 transition-all hover:shadow-xl hover:shadow-solar/30 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <a href={HERO.primaryCtaHref}>
                    {HERO.primaryCta}
                    <ArrowRight className="size-5 ml-1" aria-hidden="true" />
                  </a>
                </Button>
              </motion.div>

              <motion.div variants={buttonVariants}>
                <Button
                  asChild
                  size="lg"
                  className="bg-solar-green hover:bg-emerald-700 text-white font-semibold rounded-xl h-12 sm:h-14 px-6 sm:px-8 text-base shadow-lg shadow-emerald-600/25 transition-all hover:shadow-xl hover:shadow-emerald-600/30 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <a href={HERO.secondaryCtaHref}>
                    <Phone className="size-5 mr-1" aria-hidden="true" />
                    {HERO.secondaryCta}
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right side — Image / Visual (40%) */}
          <motion.div
            className="lg:col-span-2 hidden lg:flex items-center justify-center"
            variants={imageVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute -inset-4 rounded-3xl animate-pulse-glow"
                aria-hidden="true"
              />
              {/* Solar panel illustration card */}
              <div className="relative glass-dark rounded-2xl p-6 flex flex-col items-center gap-4">
                <Zap className="size-16 text-solar" aria-hidden="true" />
                <p className="text-white/90 font-heading font-bold text-xl text-center">
                  Clean Energy Starts Here
                </p>
                <p className="text-white/60 text-sm text-center max-w-[240px]">
                  Switch to solar and save up to <span className="text-solar font-semibold">70%</span> on electricity bills
                </p>
                <div className="flex items-center gap-2 text-solar-green text-sm font-medium">
                  <span className="size-2 rounded-full bg-solar-green animate-pulse" aria-hidden="true" />
                  Serving Lahore &amp; Beyond
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats row ── */}
        <motion.div
          ref={statsRef}
          className="mt-12 sm:mt-16 lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="glass-dark rounded-2xl p-4 sm:p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
              {HERO.stats.map((stat, index) => (
                <StatItem
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  index={index}
                  shouldAnimate={statsInView}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
