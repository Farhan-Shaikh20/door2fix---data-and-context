import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Door2Fix Mobile — Doorstep Mobile Repair in Ahmedabad",
    template: "%s | Door2Fix Mobile Repair Ahmedabad",
  },
  description:
    "Ahmedabad's trusted doorstep mobile repair service. Expert technicians come to your home or office in 30-45 minutes. Screen, battery, charging, camera repair for all major brands. Transparent pricing. ₹100 visit charge.",
  keywords: [
    "mobile repair Ahmedabad",
    "doorstep phone repair Ahmedabad",
    "screen repair Ahmedabad",
    "iPhone repair Ahmedabad",
    "Samsung repair Ahmedabad",
    "battery replacement Ahmedabad",
    "home mobile repair service Ahmedabad",
  ],
  openGraph: {
    title: "Door2Fix Mobile — Doorstep Mobile Repair in Ahmedabad",
    description: "Expert doorstep mobile repair at your home or office in 30-45 minutes.",
    type: "website",
    locale: "en_IN",
    url: "https://door2fixmobile.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Door2Fix Mobile",
              "image": "https://door2fixmobile.com/logo.png",
              "@id": "https://door2fixmobile.com",
              "url": "https://door2fixmobile.com",
              "telephone": "+917436020661",
              "priceRange": "₹₹",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "83/1 Jantanagar, Near Khoja Jammat Khana, Ramol Road, CTM",
                "addressLocality": "Ahmedabad",
                "addressRegion": "Gujarat",
                "postalCode": "382449",
                "addressCountry": "IN",
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 23.0033,
                "longitude": 72.6468,
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
                "opens": "10:00",
                "closes": "19:00",
              },
              "servesCuisine": "Mobile Repair",
              "areaServed": "Ahmedabad, Gandhinagar",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
