import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Trippanther Tour & Travels – Manali & Kasol New Year Trip 5N/6D",
  description:
    "Experience the grace and beauty of Manali & Kasol with Trippanther Tour & Travels. Book your 5 Nights / 6 Days New Year Special trip featuring Solang Valley, Atal Tunnel, Kullu, Kasol, and more. Premium travel experiences with comfortable stays and adventure activities.",
  keywords: [
    "Manali trip",
    "Kasol trip",
    "New Year trip",
    "Himachal Pradesh tour",
    "adventure travel",
    "Trippanther",
    "Solang Valley",
    "Atal Tunnel",
    "Kullu",
    "Parvati Valley",
  ],
  authors: [{ name: "Trippanther Tour & Travels" }],
  creator: "Trippanther Tour & Travels",
  publisher: "Trippanther Tour & Travels",
  formatDetection: {
    telephone: true,
    email: true,
  },
  metadataBase: new URL("https://trippanther.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://trippanther.com",
    siteName: "Trippanther Tour & Travels",
    title: "Trippanther Tour & Travels – Manali & Kasol New Year Trip 5N/6D",
    description:
      "Experience the grace and beauty of Manali & Kasol with our premium 5N/6D New Year Special trip. Adventure, comfort, and unforgettable memories await!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Trippanther Manali & Kasol New Year Trip",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trippanther Tour & Travels – Manali & Kasol New Year Trip",
    description:
      "Book your 5N/6D New Year Special trip to Manali & Kasol. Premium travel experiences await!",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Trippanther Tour & Travels",
  description:
    "Professional Tours & Travel Agency specializing in adventure & premium travel experiences",
  url: "https://trippanther.com",
  telephone: "+91-9243585890",
  email: "infotrippanther@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  sameAs: [],
  offers: {
    "@type": "TouristTrip",
    name: "Manali & Kasol New Year Special Trip – 5N/6D",
    description:
      "Experience the grace and beauty of Manali & Kasol with our premium travel package",
    touristType: "Adventure Travelers",
    itinerary: {
      "@type": "ItemList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Delhi to Manali" },
        { "@type": "ListItem", position: 2, name: "Manali Local Sightseeing" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Solang Valley & Atal Tunnel",
        },
        { "@type": "ListItem", position: 4, name: "Kullu & Kasol" },
        { "@type": "ListItem", position: 5, name: "Chalal Trek & Manikaran" },
        { "@type": "ListItem", position: 6, name: "Return to Delhi" },
      ],
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: "7000",
      highPrice: "8000",
      offerCount: 3,
    },
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "150",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${inter.variable} antialiased bg-[#0a1628] text-white`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
