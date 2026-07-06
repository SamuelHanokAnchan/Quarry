import type { Metadata } from "next";
import Noise from "@/components/Noise";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quarry — Describe the data you need.",
  description:
    "Quarry is an AI-powered data acquisition platform. Describe the dataset you need in plain language and Quarry finds it, fills in the gaps, and hands you something ready to use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Instrument+Serif:ital@1&family=Fredoka:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <Noise />
        {children}
      </body>
    </html>
  );
}
