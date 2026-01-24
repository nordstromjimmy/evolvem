import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Structured Data (JSON-LD) for Rich Snippets in Google
const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Evolvem",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "iOS, Android, Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Transform your daily tasks into an epic quest. Earn XP, level up, and unlock your full potential with Evolvem - the gamified productivity app that makes achieving your goals addictive.",
  author: {
    "@type": "Organization",
    name: "Evolvem",
    url: "https://www.evolvem.app",
    logo: "https://www.evolvem.app/logo.png",
  },
  image: "https://www.evolvem.app/logo.png",
  url: "https://www.evolvem.app",
};

export const metadata: Metadata = {
  // Enhanced title with template for subpages
  title: {
    default: "Evolvem - Level up your life through gamified productivity",
    template: "%s | Evolvem",
  },
  description:
    "Transform your daily tasks into an epic quest. Earn XP, level up, and unlock your full potential with Evolvem - the gamified productivity app that makes achieving your goals addictive.",

  // Enhanced keywords (array format for better organization)
  keywords: [
    // Primary keywords
    "productivity app",
    "gamification",
    "task management",
    "goal tracking",

    // Secondary keywords
    "RPG productivity",
    "level up",
    "XP system",
    "habit tracker",
    "time blocking",
    "calendar app",
    "self improvement",

    // Long-tail keywords
    "gamified productivity app",
    "productivity app with XP",
    "RPG task manager",
    "level up your life",
    "achievement system",
    "daily planner app",
  ],

  authors: [{ name: "Evolvem", url: "https://www.evolvem.app" }],
  creator: "Evolvem",
  publisher: "Evolvem",

  // Prevent automatic format detection
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  metadataBase: new URL("https://www.evolvem.app"),
  alternates: {
    canonical: "/",
  },

  // Enhanced Open Graph
  openGraph: {
    title: "Evolvem - Level Up Your Life",
    description:
      "Gamified productivity app that transforms your tasks into XP. Schedule, complete, and level up your way to self-improvement.",
    url: "https://www.evolvem.app",
    siteName: "Evolvem",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Evolvem - Gamified Productivity App",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Enhanced Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Evolvem - Level Up Your Life",
    description:
      "Transform your productivity into an epic adventure. Earn XP, level up, and achieve your goals.",
    images: ["/logo.png"],
    creator: "@evolvem", // TODO: Update with your actual Twitter handle
  },

  // Enhanced robots configuration
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Icons
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  // Verification codes (add after setting up)
  verification: {
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },

  // Apple Web App
  appleWebApp: {
    capable: true,
    title: "Evolvem",
    statusBarStyle: "black-translucent",
  },

  // Category
  category: "productivity",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable}`}>
      <head>
        {/* Structured Data (JSON-LD) for Google Rich Snippets */}
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* DNS Prefetch for external resources */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />

        {/* Favicon */}
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />

        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#020617" />

        {/* Viewport for responsive design */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
      </head>
      <body className="font-inter antialiased">{children}</body>
    </html>
  );
}
