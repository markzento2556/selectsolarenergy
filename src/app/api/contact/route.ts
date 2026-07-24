import { NextResponse } from 'next/server';
import { z } from 'zod';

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

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    // Validate with zod
    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors).flat()[0] ?? 'Invalid form data';
      return NextResponse.json(
        { success: false, error: firstError },
        { status: 400 }
      );
    }

    const data: ContactFormData = result.data;

    // Log the contact form submission
    console.log('📧 New Contact Form Submission:', {
      name: data.name,
      phone: data.phone,
      email: data.email,
      propertyType: data.propertyType,
      message: data.message || '(No message)',
      timestamp: new Date().toISOString(),
    });

    // In production, you would:
    // - Send an email notification
    // - Save to database
    // - Send to a CRM
    // - Send WhatsApp notification

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your inquiry! We will contact you within 24 hours.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
