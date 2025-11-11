import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://water-damage-website-teal.vercel.app'),
  title: {
    default: "WaterCare Pro | 24/7 Water Damage Restoration Services",
    template: "%s | WaterCare Pro"
  },
  description: "Professional 24/7 water damage restoration, flood cleanup, and emergency water removal services. Licensed, insured, IICRC certified technicians. Fast response nationwide. Call 1-800-911-9111",
  keywords: ["water damage restoration", "flood cleanup", "emergency water removal", "water damage repair", "mold remediation", "water extraction", "burst pipe repair", "24/7 emergency service", "certified water restoration", "flood damage cleanup"],
  authors: [{ name: "WaterCare Pro" }],
  creator: "WaterCare Pro",
  publisher: "WaterCare Pro",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://water-damage-website-teal.vercel.app",
    siteName: "WaterCare Pro",
    title: "WaterCare Pro | 24/7 Water Damage Restoration Services",
    description: "Professional water damage restoration services available 24/7. Emergency response, certified technicians, nationwide coverage.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "WaterCare Pro - Water Damage Restoration"
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WaterCare Pro | 24/7 Water Damage Restoration",
    description: "Professional water damage restoration services available 24/7",
    images: ["/og-image.jpg"],
    creator: "@watercarepro"
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://water-damage-website-teal.vercel.app"
  }
};

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "EmergencyService"],
      "@id": "https://water-damage-website-teal.vercel.app/#business",
      "name": "WaterCare Pro - Water Damage Restoration",
      "alternateName": "WaterCare Pro",
      "description": "Professional 24/7 water damage restoration, flood cleanup, and emergency water removal services. Licensed, insured, and IICRC certified technicians serving nationwide.",
      "url": "https://water-damage-website-teal.vercel.app",
      "telephone": "+18009119111",
      "email": "help@watercarepro.com",
      "priceRange": "$$",
      "openingHours": "Mo-Su 00:00-23:59",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US",
        "addressRegion": "Nationwide"
      },
      "areaServed": {
        "@type": "Country",
        "name": "United States"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Water Damage Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Water Extraction",
              "description": "24/7 rapid water removal using industrial-grade equipment",
              "provider": {
                "@id": "https://water-damage-website-teal.vercel.app/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Structural Drying & Dehumidification",
              "description": "Complete drying of walls, floors, and ceilings",
              "provider": {
                "@id": "https://water-damage-website-teal.vercel.app/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mold Remediation",
              "description": "Professional mold removal and prevention services",
              "provider": {
                "@id": "https://water-damage-website-teal.vercel.app/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Flood Cleanup",
              "description": "Complete flood damage restoration and cleanup",
              "provider": {
                "@id": "https://water-damage-website-teal.vercel.app/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Burst Pipe Repair",
              "description": "Emergency burst pipe repair and water damage restoration",
              "provider": {
                "@id": "https://water-damage-website-teal.vercel.app/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Fire Damage Water Cleanup",
              "description": "Water damage cleanup after fire suppression",
              "provider": {
                "@id": "https://water-damage-website-teal.vercel.app/#business"
              }
            }
          }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "500",
        "bestRating": "5",
        "worstRating": "1"
      },
      "sameAs": [
        "https://www.facebook.com/watercarepro",
        "https://twitter.com/watercarepro",
        "https://www.instagram.com/watercarepro",
        "https://www.linkedin.com/company/watercarepro"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://water-damage-website-teal.vercel.app/#website",
      "url": "https://water-damage-website-teal.vercel.app",
      "name": "WaterCare Pro",
      "description": "Professional water damage restoration services available 24/7",
      "publisher": {
        "@id": "https://water-damage-website-teal.vercel.app/#organization"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://water-damage-website-teal.vercel.app/blog?search={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://water-damage-website-teal.vercel.app/#organization",
      "name": "WaterCare Pro",
      "url": "https://water-damage-website-teal.vercel.app",
      "logo": {
        "@type": "ImageObject",
        "url": "https://water-damage-website-teal.vercel.app/logo.png",
        "width": "600",
        "height": "60"
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+18009119111",
          "contactType": "Emergency Service",
          "areaServed": "US",
          "availableLanguage": ["English", "Spanish"],
          "contactOption": "TollFree"
        },
        {
          "@type": "ContactPoint",
          "telephone": "+18009119111",
          "contactType": "Customer Service",
          "areaServed": "US",
          "availableLanguage": ["English", "Spanish"]
        }
      ]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://water-damage-website-teal.vercel.app/#service",
      "name": "Water Damage Restoration Services",
      "description": "24/7 emergency water damage restoration, flood cleanup, mold remediation, and complete restoration services",
      "provider": {
        "@id": "https://water-damage-website-teal.vercel.app/#business"
      },
      "serviceType": "Water Damage Restoration",
      "areaServed": {
        "@type": "Country",
        "name": "United States"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://water-damage-website-teal.vercel.app" />
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
          strategy="beforeInteractive"
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
