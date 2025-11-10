import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Water Damage Restoration Services | 24/7 Emergency Response",
  description: "Professional water damage restoration, flood cleanup, and emergency water removal services. Available 24/7 for residential and commercial properties. Fast response, certified technicians.",
  keywords: "water damage restoration, flood cleanup, emergency water removal, water damage repair, mold remediation, water extraction",
  openGraph: {
    title: "Water Damage Restoration Services | 24/7 Emergency Response",
    description: "Professional water damage restoration services available 24/7",
    type: "website",
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Water Damage Restoration Services",
  "description": "Professional water damage restoration and emergency services",
  "telephone": "+1-800-WATER-911",
  "priceRange": "$$",
  "openingHours": "Mo-Su 00:00-23:59",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "US"
  },
  "areaServed": "United States",
  "serviceType": ["Water Damage Restoration", "Flood Cleanup", "Emergency Water Removal"]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </body>
    </html>
  );
}
