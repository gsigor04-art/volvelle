import type { Metadata, Viewport } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { MotionProviders } from "@/components/motion-providers";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const lato = Lato({
  weight: ['400', '700', '900'], // Lato doesn't have 600 weight from Google Fonts usually, wait let's use 400, 700, 900. Actually let me use 400, 700.
  variable: "--font-lato",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  title: "igor.build — Custom AI Agents for Companies",
  description: "Independent AI engineer building custom AI agents in 14 days. For teams that want real automation — not demos, not experiments.",
  openGraph: {
    title: "igor.build — Custom AI Agents for Companies",
    description: "Independent AI engineer building custom AI agents in 14 days. For teams that want real automation — not demos, not experiments.",
    // TODO: Add OG image
    // images: ['/og-image.jpg'],
  },
  twitter: {
    card: "summary_large_image",
    title: "igor.build — Custom AI Agents for Companies",
    description: "Independent AI engineer building custom AI agents in 14 days. For teams that want real automation — not demos, not experiments.",
    // TODO: Add Twitter image
    // images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`} suppressHydrationWarning>
      <head>
        {/* TODO: Add Plausible Analytics */}
      </head>
      <body className="antialiased font-sans" suppressHydrationWarning>
        <MotionProviders>{children}</MotionProviders>
      </body>
    </html>
  );
}
