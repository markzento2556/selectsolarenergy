import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Select Solar Energy | Premium Solar Solutions in Lahore, Pakistan",
  description:
    "Transform your energy future with Select Solar Energy. Expert solar panel installation for residential, commercial & industrial properties in Lahore. Free consultation available.",
  keywords: [
    "solar energy Lahore",
    "solar panel installation Pakistan",
    "residential solar systems",
    "commercial solar Lahore",
    "industrial solar solutions",
    "net metering Pakistan",
    "solar inverter",
    "lithium battery solar",
    "hybrid solar system",
    "off grid solar",
    "on grid solar",
    "Select Solar Energy",
    "solar company Lahore",
    "solar installation Ichhra",
    "reduce electricity bills Pakistan",
  ],
  authors: [{ name: "Select Solar Energy" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Select Solar Energy | Premium Solar Solutions in Lahore",
    description:
      "Transform your energy future with reliable solar solutions for homes and businesses across Lahore. From consultation to installation.",
    url: "https://selectsolarenergy.pk",
    siteName: "Select Solar Energy",
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: "/hero-solar.png",
        width: 1344,
        height: 768,
        alt: "Select Solar Energy Installation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Select Solar Energy | Premium Solar Solutions in Lahore",
    description:
      "Transform your energy future with reliable solar solutions for homes and businesses across Lahore.",
    images: ["/hero-solar.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://selectsolarenergy.pk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Select Solar Energy",
              description:
                "Premium solar energy solutions provider in Lahore, Pakistan. Expert installation for residential, commercial and industrial properties.",
              image: "/hero-solar.png",
              telephone: "+923324567755",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Shama Road, Ichhra",
                addressLocality: "Lahore",
                addressRegion: "Punjab",
                postalCode: "54000",
                addressCountry: "PK",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ],
                  opens: "10:00",
                  closes: "18:00",
                },
              ],
              url: "https://selectsolarenergy.pk",
              geo: {
                "@type": "GeoCoordinates",
                latitude: 31.5407713,
                longitude: 74.3122501,
              },
              priceRange: "$$",
              areaServed: {
                "@type": "City",
                name: "Lahore",
              },
              serviceType: [
                "Solar Panel Installation",
                "Net Metering",
                "Hybrid Solar Systems",
                "On Grid Systems",
                "Off Grid Systems",
                "Solar Inverter Installation",
                "Lithium Battery Solutions",
                "Solar Maintenance & Repair",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-body antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
