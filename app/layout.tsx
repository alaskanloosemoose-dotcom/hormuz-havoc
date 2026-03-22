import type { Metadata } from "next";
import "./globals.css";

// ============================================================
// HORMUZ HAVOC 2026 — Root Layout
// Next.js 15 App Router layout
// ============================================================

export const metadata: Metadata = {
  title: "Hormuz Havoc: Trump's Tweet Terror Simulator",
  description:
    "An over-the-top satirical browser game about reopening the Strait of Hormuz while Trump tweets chaos. Built with Next.js 15, PixiJS v8, and Framer Motion.",
  keywords: ["game", "satire", "strategy", "hormuz", "trump", "browser game"],
  openGraph: {
    title: "Hormuz Havoc: Trump's Tweet Terror Simulator",
    description: "Can you reopen the Strait of Hormuz before Trump's tweets destroy everything?",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
