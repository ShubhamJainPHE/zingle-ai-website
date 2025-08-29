import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LeadMagnetPopup from '@/components/LeadMagnetPopup';
import StickyNotification from '@/components/StickyNotification';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zingle AI - Stop AI Hallucinations Forever | Enterprise Metadata Foundation",
  description: "Turn your codebase into the foundation for 100% accurate AI across Databricks, Snowflake, MongoDB. Trusted by 500+ enterprises. 30-minute setup.",
  keywords: "AI accuracy, enterprise AI, metadata management, AI hallucinations, Databricks, Snowflake, MongoDB, data context, business intelligence",
  authors: [{ name: "Zingle AI" }],
  creator: "Zingle AI",
  publisher: "Zingle AI",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zingle.ai",
    siteName: "Zingle AI",
    title: "Zingle AI - Stop AI Hallucinations Forever",
    description: "Enterprise metadata foundation for 100% accurate AI. Trusted by Fortune 500 companies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zingle AI - Enterprise AI Accuracy Solution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zingle AI - Stop AI Hallucinations Forever",
    description: "Enterprise metadata foundation for 100% accurate AI. Trusted by Fortune 500 companies.",
    images: ["/og-image.png"],
    creator: "@zingleai",
  },
  metadataBase: new URL("https://zingle.ai"),
  alternates: {
    canonical: "https://zingle.ai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Zingle AI",
              "description": "Enterprise metadata foundation for 100% accurate AI",
              "url": "https://zingle.ai",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web",
              "offers": {
                "@type": "Offer",
                "price": "499",
                "priceCurrency": "USD",
                "priceValidUntil": "2025-12-31"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "ratingCount": "500"
              },
              "creator": {
                "@type": "Organization",
                "name": "Zingle AI",
                "url": "https://zingle.ai"
              }
            }),
          }}
        />
        
        {/* Performance hints */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <LeadMagnetPopup />
        <StickyNotification />
      </body>
    </html>
  );
}
