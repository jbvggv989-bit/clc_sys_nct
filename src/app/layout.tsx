import type { Metadata } from "next";
import { Marcellus, Playfair_Display, Sora } from "next/font/google";
import "./globals.css";
import { CLIENT } from "@/config/client";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${CLIENT.name} | Refined Beauty, Rooted in Science`,
  description:
    "Bespoke dermatology, aesthetic medicine, and wellness tailored to your natural radiance in New Cairo & Sheikh Zayed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${marcellus.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-background font-sans text-foreground antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
