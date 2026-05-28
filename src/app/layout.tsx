import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import { GrainOverlay } from "@/components/primitives/GrainOverlay";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Namsot Auto Repairs & Tire Works | Waterloo, ON",
  description:
    "Trusted auto repair in Waterloo, ON. Oil changes, brakes, tires, transmission, suspension & AC repair. Family-owned, 4.5 stars from 88 reviews.",
  keywords:
    "auto repair Waterloo, car mechanic, oil change, brake repair, tire shop Waterloo, Namsot Auto",
  openGraph: {
    title: "Namsot Auto Repairs & Tire Works",
    description:
      "Your one-stop shop for car repairs in Waterloo, ON. Family-owned, 4.5 stars from 88 reviews.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
        <GrainOverlay />
      </body>
    </html>
  );
}
