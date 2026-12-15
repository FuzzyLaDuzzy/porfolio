import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { links } from "./content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Flávio Silva — Informatics Engineering Master's student at the University of Minho (Braga, Portugal), open to junior roles. Python, full-stack, data and LLMs: dqvouch (LLM data quality tests, on PyPI), JobRadar and Courtside.";

// The site's main address, for search engines and link previews (LinkedIn, WhatsApp...). The copies on Vercel
// give the same one: theirs has no /porfolio, so building it from the prefix pointed to pages that don't exist
const site = "https://fuzzyladuzzy.github.io/porfolio";
const shareImage = { url: `${site}/og.png`, width: 1200, height: 630, alt: "Flávio Silva · Software Engineer" };

export const metadata: Metadata = {
  title: "Flávio Silva · Software Engineer",
  description,
  alternates: { canonical: `${site}/` },
  authors: [{ name: "Flávio Silva" }],
  keywords: [
    "Flávio Silva",
    "Software Engineer",
    "Portfolio",
    "University of Minho",
    "Braga",
    "Web Developer",
    "JobRadar",
  ],
  openGraph: {
    title: "Flávio Silva · Software Engineer",
    description,
    type: "website",
    locale: "en_US",
    alternateLocale: ["pt_PT"],
    url: `${site}/`,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flávio Silva · Software Engineer",
    description,
    images: [shareImage.url],
  },
};

// Who this site is about, for search engines: the name tied to the GitHub and LinkedIn profiles
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Flávio Silva",
  url: `${site}/`,
  image: `${site}/profile4-square.jpg`,
  jobTitle: "Software Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Braga", addressCountry: "PT" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Minho" },
  sameAs: [links.github, links.linkedin],
};

// The sections fade in as they scroll into view, so they start hidden (opacity 0) in the HTML. Without
// JavaScript they would stay hidden: this shows them as they are
const noScriptStyle =
  '<style>[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}</style>';

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <noscript dangerouslySetInnerHTML={{ __html: noScriptStyle }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
