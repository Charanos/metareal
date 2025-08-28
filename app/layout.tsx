import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ui";
import { Geist, Nunito } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/components/ui";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "MetaReal AI - Pioneering AI Consulting Solutions",
  description:
    "Cutting-edge AI consulting services with immersive digital experiences. Transform your business with MetaReal's innovative AI solutions.",
  keywords: [
    "AI consulting",
    "artificial intelligence",
    "machine learning",
    "digital transformation",
    "AI solutions",
  ],
  authors: [{ name: "MetaReal AI" }],
  creator: "MetaReal AI",
  publisher: "MetaReal AI",
  openGraph: {
    title: "MetaReal AI - Pioneering AI Consulting Solutions",
    description:
      "Transform your business with cutting-edge AI consulting services",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MetaReal AI - Pioneering AI Consulting Solutions",
    description:
      "Transform your business with cutting-edge AI consulting services",
  },
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${nunito.variable} antialiased`}>
        <ThemeProvider defaultTheme="system">
          <LanguageProvider defaultLang="en">
            <Navbar />
            {children}
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
