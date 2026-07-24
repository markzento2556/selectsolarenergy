'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Navigation,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SITE_CONFIG } from '@/lib/data';

// ── Zod Schema ──────────────────────────────────────────────
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  phone: z
    .string()
    .min(10, 'Please enter a valid phone number')
    .max(15, 'Phone number is too long')
    .regex(/^[+]?[\d\s-]+$/, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  propertyType: z.enum(['Residential', 'Commercial', 'Industrial'], {
    required_error: 'Please select a property type',
  }),
  message: z.string().max(1000, 'Message is too long').optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

type FormState = 'idle' | 'loading' | 'success' | 'error';

// ── Animation Variants ──────────────────────────────────────
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

// ── Component ───────────────────────────────────────────────
export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState<FormState>('idle');

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      propertyType: undefined,
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setFormState('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      // Send details to WhatsApp
      const whatsappText = `🌞 *New Solar Inquiry from Website*
━━━━━━━━━━━━━━━━━━
👤 *Name:* ${data.name}
📱 *Phone:* ${data.phone}
📧 *Email:* ${data.email}
🏠 *Property Type:* ${data.propertyType}
💬 *Message:* ${data.message || 'No message provided'}
━━━━━━━━━━━━━━━━━━
📅 ${new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })}`;

      const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(whatsappText)}`;
      window.open(whatsappUrl, '_blank');

      setFormState('success');
      reset();
      setTimeout(() => setFormState('idle'), 5000);
    } catch {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 5000);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-amber-50/60 blur-3xl" />
        <div className="absolute -left-32 bottom-1/4 h-80 w-80 rounded-full bg-emerald-50/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12 text-center md:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-700">
            <MessageSquare className="size-4" />
            Get In Touch
          </div>
          <h2 className="font-heading text-3xl font-bold text-solar-dark sm:text-4xl lg:text-5xl">
            Get Your{' '}
            <span className="text-amber-500">Free</span> Solar Consultation
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Take the first step towards clean, affordable energy
          </p>
        </motion.div>

        {/* Two-column layout */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid gap-10 lg:grid-cols-2 lg:gap-16"
        >
          {/* ── Left: Contact Form ── */}
          <motion.div variants={fadeUpVariants}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
              <h3 className="font-heading mb-6 text-xl font-bold text-solar-dark">
                Send Us a Message
              </h3>

              {/* Success State */}
              {formState === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-semibold text-emerald-800">
                      Message Sent Successfully!
                    </p>
                    <p className="text-sm text-emerald-600">
                      WhatsApp opened with your details. Just hit send to confirm your inquiry!
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Error State */}
              {formState === 'error' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
                >
                  <AlertCircle className="size-5 shrink-0 text-red-600" />
                  <div>
                    <p className="font-semibold text-red-800">
                      Something went wrong
                    </p>
                    <p className="text-sm text-red-600">
                      Please try again or contact us directly.
                    </p>
                  </div>
                </motion.div>
              )}

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-slate-700">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`h-11 ${errors.name ? 'border-red-400 focus-visible:ring-red-200' : ''}`}
                    {...register('name')}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-sm text-red-500" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium text-slate-700">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+92 3XX XXXXXXX"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`h-11 ${errors.phone ? 'border-red-400 focus-visible:ring-red-200' : ''}`}
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="text-sm text-red-500" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`h-11 ${errors.email ? 'border-red-400 focus-visible:ring-red-200' : ''}`}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-sm text-red-500" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Property Type */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-slate-700">
                    Property Type <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    onValueChange={(value) =>
                      setValue('propertyType', value as ContactFormData['propertyType'], {
                        shouldValidate: true,
                      })
                    }
                  >
                    <SelectTrigger
                      className={`h-11 w-full ${errors.propertyType ? 'border-red-400' : ''}`}
                      aria-invalid={!!errors.propertyType}
                    >
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Residential">Residential</SelectItem>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                      <SelectItem value="Industrial">Industrial</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.propertyType && (
                    <p className="text-sm text-red-500" role="alert">
                      {errors.propertyType.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium text-slate-700">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your solar needs..."
                    rows={4}
                    className={`resize-none ${errors.message ? 'border-red-400 focus-visible:ring-red-200' : ''}`}
                    {...register('message')}
                  />
                  {errors.message && (
                    <p className="text-sm text-red-500" role="alert">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={formState === 'loading'}
                  size="lg"
                  className="h-12 w-full bg-amber-500 text-white hover:bg-amber-600 disabled:opacity-70"
                >
                  {formState === 'loading' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <MessageSquare className="size-4" />
                      Send via WhatsApp
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* ── Right: Contact Info + Map ── */}
          <motion.div variants={fadeUpVariants} className="flex flex-col gap-6">
            {/* Contact Details Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
              <h3 className="font-heading mb-6 text-xl font-bold text-solar-dark">
                Contact Information
              </h3>

              <div className="space-y-5">
                {/* Address */}
                <a
                  href={SITE_CONFIG.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-slate-50"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 transition-colors group-hover:bg-amber-200">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-solar-dark">Our Office</p>
                    <p className="text-sm text-slate-600">{SITE_CONFIG.address}</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-slate-50"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 transition-colors group-hover:bg-amber-200">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-solar-dark">Phone</p>
                    <p className="text-sm text-slate-600">{SITE_CONFIG.phone}</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-slate-50"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 transition-colors group-hover:bg-amber-200">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-solar-dark">Email</p>
                    <p className="text-sm text-slate-600">{SITE_CONFIG.email}</p>
                  </div>
                </a>

                {/* Business Hours */}
                <div className="flex items-start gap-4 rounded-xl p-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <Clock className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-solar-dark">Business Hours</p>
                    <p className="text-sm text-slate-600">{SITE_CONFIG.hours}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700"
                  size="lg"
                >
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="size-4" />
                    WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  className="flex-1 bg-amber-500 text-white hover:bg-amber-600"
                  size="lg"
                >
                  <a href={SITE_CONFIG.phoneHref}>
                    <Phone className="size-4" />
                    Call Now
                  </a>
                </Button>
              </div>

              <Button
                asChild
                variant="outline"
                className="mt-3 w-full border-slate-300"
                size="lg"
              >
                <a
                  href={SITE_CONFIG.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="size-4" />
                  Get Directions
                </a>
              </Button>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <div className="relative aspect-video w-full bg-slate-100">
                <iframe
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Select Solar Energy Location"
                  className="absolute inset-0 size-full"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
