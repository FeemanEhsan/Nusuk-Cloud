import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nusuk Cloud — World-Class Software & Technology Solutions",
    template: "%s | Nusuk Cloud",
  },
  description:
    "Nusuk Cloud delivers world-class custom software development, cloud solutions, AI automation, mobile apps, and digital transformation services that help businesses innovate, scale, and succeed.",
  keywords: [
    "custom software development",
    "cloud solutions",
    "AI automation",
    "web development",
    "mobile app development",
    "digital transformation",
    "IT consulting",
    "enterprise software",
    "Nusuk Cloud",
  ],
  authors: [{ name: "Nusuk Cloud" }],
  creator: "Nusuk Cloud",
  metadataBase: new URL("https://nusukcloud.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nusukcloud.com",
    siteName: "Nusuk Cloud",
    title: "Nusuk Cloud — World-Class Software & Technology Solutions",
    description:
      "We deliver enterprise-grade software, cloud architecture, AI automation, and digital transformation for ambitious businesses.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nusuk Cloud — World-Class Software & Technology Solutions",
    description:
      "Enterprise software, cloud, AI, and digital transformation services.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black-primary text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
