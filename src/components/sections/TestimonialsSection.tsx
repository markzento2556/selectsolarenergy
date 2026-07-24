'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, Verified } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { TESTIMONIALS } from '@/lib/data';
import { Button } from '@/components/ui/button';

interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((part) => part && !part.startsWith('['))
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '?';
}

// Different background colors for avatar variety
const avatarColors = [
  'bg-amber-500/20 ring-amber-500/30 text-amber-400',
  'bg-emerald-500/20 ring-emerald-500/30 text-emerald-400',
  'bg-sky-500/20 ring-sky-500/30 text-sky-400',
  'bg-violet-500/20 ring-violet-500/30 text-violet-400',
  'bg-rose-500/20 ring-rose-500/30 text-rose-400',
  'bg-teal-500/20 ring-teal-500/30 text-teal-400',
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-slate-600 text-slate-600'
          }`}
        />
      ))}
    </div>
  );
}

function AvatarCircle({ name, index }: { name: string; index: number }) {
  const initials = getInitials(name);
  const colorClass = avatarColors[index % avatarColors.length];
  return (
    <div
      className={`flex size-12 shrink-0 items-center justify-center rounded-full ring-2 ${colorClass}`}
      aria-hidden="true"
    >
      <span className="font-heading text-lg font-bold">{initials}</span>
    </div>
  );
}

function GoogleStarsBadge() {
  return (
    <div className="flex items-center gap-3 rounded-full bg-white/5 border border-white/10 px-5 py-2.5 backdrop-blur-sm">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <span className="text-sm font-medium text-white">5.0 Rating</span>
      <span className="text-xs text-gray-500">on Google</span>
    </div>
  );
}

export default function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const autoplayRef = useState(
    () =>
      new Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      })
  )[0];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
    },
    [autoplayRef]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  const togglePause = useCallback(() => {
    if (isPaused) {
      autoplayRef.reset();
    } else {
      autoplayRef.stop();
    }
    setIsPaused(!isPaused);
  }, [isPaused, autoplayRef]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('select', onSelect);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#0F172A] py-20 md:py-28">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 size-80 rounded-full bg-amber-500/5 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 size-80 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-amber-500/[0.02] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:mb-16"
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            What Our{' '}
            <span className="solar-gradient-text">Clients</span>{' '}
            Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400 md:text-lg">
            Real feedback from our solar energy customers across Lahore
          </p>
          <div className="mt-6 flex justify-center">
            <GoogleStarsBadge />
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
          onMouseEnter={() => !isPaused && autoplayRef.stop()}
          onMouseLeave={() => !isPaused && autoplayRef.play()}
        >
          {/* Embla Container */}
          <div ref={emblaRef} className="overflow-hidden" role="region" aria-roledescription="carousel" aria-label="Customer testimonials">
            <div className="flex -ml-4 md:-ml-6">
              {TESTIMONIALS.map((testimonial: TestimonialItem, index: number) => (
                <div
                  key={index}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 md:pl-6 lg:basis-1/3"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Testimonial ${index + 1} of ${TESTIMONIALS.length}`}
                >
                  {/* Glass Card */}
                  <div className="glass-dark flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:border-amber-500/20 md:p-8">
                    {/* Quote Icon + Verified Badge */}
                    <div className="mb-4 flex items-center justify-between">
                      <Quote className="size-8 text-amber-500/40" />
                      <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                        <Verified className="size-3" />
                        Verified
                      </div>
                    </div>

                    {/* Star Rating */}
                    <StarRating rating={testimonial.rating} />

                    {/* Quote Text */}
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-300 md:text-base md:leading-relaxed">
                      {testimonial.text}
                    </blockquote>

                    {/* Customer Info */}
                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                      <AvatarCircle name={testimonial.name} index={index} />
                      <div>
                        <p className="font-heading text-sm font-semibold text-white md:text-base">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-gray-400 md:text-sm">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollPrev}
              className="size-10 rounded-full border border-white/10 text-white hover:bg-white/10 hover:text-amber-400"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="size-5" />
            </Button>

            {/* Dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((_, index: number) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  role="tab"
                  aria-selected={selectedIndex === index}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    selectedIndex === index
                      ? 'w-8 bg-amber-500'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={scrollNext}
              className="size-10 rounded-full border border-white/10 text-white hover:bg-white/10 hover:text-amber-400"
              aria-label="Next testimonial"
            >
              <ChevronRight className="size-5" />
            </Button>
          </div>

          {/* Pause/Play indicator */}
          <button
            onClick={togglePause}
            className="mx-auto mt-3 block text-xs text-gray-500 transition-colors hover:text-gray-300"
            aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
          >
            {isPaused ? '▶ Resume' : '⏸ Paused, hover to pause'}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
