import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#09171d" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pawcurepethospital.com"),
  title: "Pawcure Pet Hospital - Advanced Veterinary Care in Bengaluru",
  description:
    "Experience world-class, luxury pet care at Pawcure Pet Hospital in Electronic City, Bengaluru. We offer compassionate treatment, emergency support, advanced diagnostics, grooming, and surgery.",
  keywords: [
    "Veterinary Hospital Electronic City",
    "Best Pet Clinic Bengaluru",
    "Pawcure Pet Hospital",
    "Emergency Vet Bengaluru",
    "Dog Grooming Electronic City",
    "Cat Doctor Bengaluru",
    "Pet Surgery Karnataka",
    "Veterinarian Electronic City",
  ],
  authors: [{ name: "Pawcure Pet Hospital" }],
  openGraph: {
    title: "Pawcure Pet Hospital | Elite Veterinary Care in Electronic City",
    description:
      "Advanced care for the ones you love most. Compassionate treatment, certified vets, modern diagnostics, and emergency support.",
    url: "https://pawcurepethospital.com",
    siteName: "Pawcure Pet Hospital",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Pawcure Pet Hospital Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pawcure Pet Hospital",
    description: "Advanced care for the ones you love most in Electronic City, Bengaluru.",
    images: ["/logo.jpg"],
  },
  alternates: {
    canonical: "https://pawcurepethospital.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    "name": "Pawcure Pet Hospital",
    "image": "https://pawcurepethospital.com/logo.jpg",
    "priceRange": "$$",
    "telephone": "+918904803003",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1235, basement, 9th Cross Rd, below Sangeetha Mobile, Ananth Nagar Phase 2, Electronic City",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560100",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "12.835283507057376",
      "longitude": "77.6938040826916"
    },
    "url": "https://pawcurepethospital.com",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "10:00",
      "closes": "21:30"
    }
  };

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-warm-beige text-charcoal dark:bg-dark-bg dark:text-gray-100 font-body">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
