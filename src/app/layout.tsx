import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Cursor from "@/components/motion/Cursor";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { profile, siteUrl } from "@/lib/data";

// Note: Next emits <meta name="next-size-adjust" content=""> because these fonts use size-adjusted
// fallbacks (less layout shift). Turbopack ignores adjustFontFallback: false, so the tag stays; it is an
// internal marker with no SEO effect.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = "Samuel Abolo | AI Platform Engineer";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Samuel Abolo" },
  description: profile.description,
  keywords: ["Samuel Abolo", "Abolo Samuel", "AI Platform Engineer", "Agentic AI", "Google Cloud", "Vertex AI", "ML infrastructure", "MLOps"],
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: {
    title,
    description: profile.description,
    siteName: profile.name,
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
    creator: "@samuel_abolo",
  },
};

export const viewport: Viewport = {
  themeColor: "#090a0d",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  image: `${siteUrl}/sam-pictures/headshot.png`,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  sameAs: [profile.socials.github, profile.socials.linkedin, profile.socials.twitter],
  knowsAbout: ["AI agent platforms", "Google Cloud", "Vertex AI", "ML infrastructure", "Distributed systems"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="sam"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-base-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll>
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
        </SmoothScroll>
        <Cursor />
        <div aria-hidden className="grain" />
        <Analytics />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-9TPFCHM5F2" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-9TPFCHM5F2');
        `}</Script>
      </body>
    </html>
  );
}
