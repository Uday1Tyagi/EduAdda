import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),

  title: {
    default: "EduAdda | Live Online Learning Platform",
    template: "%s | EduAdda",
  },

  description:
    "EduAdda offers live online classes for English Speaking, Programming, Mathematics and School Tuition with experienced teachers and FREE demo classes.",

  keywords: [
    "EduAdda",
    "online classes",
    "live online classes",
    "English speaking classes",
    "English speaking course",
    "programming classes",
    "coding classes",
    "mathematics classes",
    "school tuition",
    "online tuition",
    "live Zoom classes",
    "online learning platform",
  ],

  authors: [
    {
      name: "EduAdda",
    },
  ],

  creator: "EduAdda",
  publisher: "EduAdda",

  verification: {
    google: "hHRahbFP0POtqWr42a8tDCq_8BIHKtHRxKcRYnskh20",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "EduAdda | Live Online Learning Platform",
    description:
      "Learn English, Programming, Mathematics and School subjects through live online classes with experienced teachers.",
    type: "website",
    locale: "en_IN",
    siteName: "EduAdda",
  },

  twitter: {
    card: "summary_large_image",
    title: "EduAdda | Live Online Learning Platform",
    description:
      "Live online classes for English, Programming, Mathematics and School Tuition.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "EduAdda",
    url: siteUrl,
    description:
      "EduAdda is a live online learning platform offering English Speaking, Programming, Mathematics and School Tuition classes.",
    sameAs: [],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>

      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}