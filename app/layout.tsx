import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Jayanth Kumar Karnika — Backend & Full-Stack Engineer",
    template: "%s | Jayanth Kumar Karnika",
  },
  description:
    "Portfolio of Jayanth Kumar Karnika, a Backend & Full-Stack Engineer in Hyderabad, India building reliable services, search systems, caching layers, and practical AI-powered developer tools.",
  keywords: [
    "Jayanth Kumar Karnika",
    "Backend Engineer",
    "Full-Stack Engineer",
    "Node.js",
    "Next.js",
    "PostgreSQL",
    "Redis",
    "MCP",
    "Hyderabad",
  ],
  authors: [{ name: "Jayanth Kumar Karnika" }],
  creator: "Jayanth Kumar Karnika",
  openGraph: {
    title: "Jayanth Kumar Karnika — Backend & Full-Stack Engineer",
    description:
      "Backend services, full-stack applications, production search systems, performance optimization, and practical AI-powered developer tools.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayanth Kumar Karnika — Backend & Full-Stack Engineer",
    description: "Building reliable systems. Solving real engineering problems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3efe4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
