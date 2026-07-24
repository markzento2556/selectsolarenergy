'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageCircleQuestion } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { FAQ_ITEMS } from '@/lib/data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] py-20 md:py-28"
    >
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-100/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12 text-center md:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-700">
            <MessageCircleQuestion className="size-4" />
            Got Questions?
          </div>
          <h2 className="font-heading text-3xl font-bold text-solar-dark sm:text-4xl lg:text-5xl">
            Frequently Asked{' '}
            <span className="text-amber-500">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Everything you need to know about going solar
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <Accordion
            type="single"
            collapsible
            className="space-y-3"
          >
            {FAQ_ITEMS.map((item, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AccordionItem
                  value={`item-${index}`}
                  className="group rounded-xl border border-slate-200 bg-white px-6 shadow-sm transition-all duration-300 data-[state=open]:border-amber-300 data-[state=open]:shadow-md"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-solar-dark hover:no-underline data-[state=open]:text-amber-600 sm:text-lg">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-slate-600 leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="mt-12 text-center md:mt-16"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="font-heading text-xl font-bold text-solar-dark sm:text-2xl">
              Still have questions?
            </h3>
            <p className="mt-2 text-slate-600">
              Our solar experts are here to help you find the perfect solution.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-6 bg-amber-500 text-white hover:bg-amber-600"
            >
              <a href="#contact">Contact Us Today</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
