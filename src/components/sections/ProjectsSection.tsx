'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { Zap, TrendingDown, ArrowRight, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ProjectItem {
  title: string;
  category: string;
  system: string;
  savings: string;
  image: string;
  client?: string;
  location?: string;
  description?: string;
  images?: string[];
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

// ── Project Gallery Component ──
function ProjectGallery({ project }: { project: ProjectItem }) {
  const projectImages = project.images || [project.image];
  const [currentImage, setCurrentImage] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const nextImage = useCallback(() => {
    setCurrentImage((prev) => (prev + 1) % projectImages.length);
  }, [projectImages.length]);

  const prevImage = useCallback(() => {
    setCurrentImage((prev) => (prev - 1 + projectImages.length) % projectImages.length);
  }, [projectImages.length]);

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[4/3]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={prefersReducedMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? {} : { opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative size-full"
          >
            <Image
              src={projectImages[currentImage]}
              alt={`${project.title} - Image ${currentImage + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Navigation arrows */}
        {projectImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition-all hover:bg-white hover:scale-105 -translate-y-1/2"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition-all hover:bg-white hover:scale-105 -translate-y-1/2"
              aria-label="Next image"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}

        {/* Dots */}
        {projectImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {projectImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === currentImage
                    ? 'size-3 bg-amber-500 shadow-md'
                    : 'size-2 bg-white/60 hover:bg-white/90'
                }`}
                aria-label={`View image ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {projectImages.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {projectImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={`relative overflow-hidden rounded-lg transition-all duration-300 shrink-0 ${
                idx === currentImage
                  ? 'ring-2 ring-amber-500 ring-offset-2 opacity-100'
                  : 'opacity-60 hover:opacity-90'
              } aspect-[4/3] w-20 sm:w-28`}
              aria-label={`Thumbnail ${idx + 1}`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                sizes="112px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Project Details Component ──
function ProjectDetails({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-col items-start justify-center gap-5">
      <Badge className="border-0 bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-1.5">
        {project.category}
      </Badge>

      <h3 className="font-heading text-2xl font-bold text-solar-dark sm:text-3xl leading-tight">
        {project.title}
      </h3>

      {project.location && (
        <div className="flex items-center gap-2 text-slate-600">
          <MapPin className="size-4 text-amber-500 shrink-0" />
          <span className="text-sm sm:text-base">{project.location}</span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="rounded-xl bg-amber-50 p-5 border border-amber-100">
          <div className="flex items-center gap-2 text-amber-600">
            <Zap className="size-5" />
            <span className="text-sm font-medium">System Size</span>
          </div>
          <p className="mt-2 font-heading text-xl font-bold text-slate-900">
            {project.system}
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-5 border border-emerald-100">
          <div className="flex items-center gap-2 text-emerald-600">
            <TrendingDown className="size-5" />
            <span className="text-sm font-medium">Monthly Savings</span>
          </div>
          <p className="mt-2 font-heading text-xl font-bold text-slate-900">
            {project.savings}
          </p>
        </div>
      </div>

      {project.client && (
        <div className="rounded-xl bg-slate-50 p-5 border border-slate-200 w-full">
          <p className="font-heading text-lg font-bold text-slate-900">
            {project.client}
          </p>
          {project.description && (
            <p className="mt-1 text-sm text-slate-500">
              {project.description}
            </p>
          )}
        </div>
      )}

      <Button
        className="gap-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600 shadow-lg shadow-amber-500/25 h-12 px-8 text-base font-semibold"
        asChild
      >
        <a href="#contact">
          Get a Similar System
          <ArrowRight className="size-4" />
        </a>
      </Button>
    </div>
  );
}

// ── Main Section ──
export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : fadeUpVariants.hidden}
          whileInView={fadeUpVariants.visible}
          viewport={{ once: true, margin: '-50px' }}
          className="mb-12 text-center md:mb-16"
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Featured{' '}
            <span className="solar-gradient-text">Projects</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 md:text-lg">
            Our recent solar installations across Pakistan
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-16 md:space-y-20">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={prefersReducedMotion ? { opacity: 1 } : fadeUpVariants.hidden}
              whileInView={fadeUpVariants.visible}
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12"
            >
              {/* Alternate layout: even projects have gallery on right */}
              {idx % 2 === 0 ? (
                <>
                  <ProjectGallery project={project as ProjectItem} />
                  <ProjectDetails project={project as ProjectItem} />
                </>
              ) : (
                <>
                  <ProjectDetails project={project as ProjectItem} />
                  <ProjectGallery project={project as ProjectItem} />
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
