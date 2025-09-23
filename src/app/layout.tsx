import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteNav } from "@/components/landing/site-nav";
import { MotionProvider } from "@/components/providers/motion-provider";
import { PageLoader } from "@/components/providers/page-loader";
import { ScrollProgressBar } from "@/components/providers/scroll-progress-bar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Motion Landing",
  description:
    "Animated landing page demo built with Framer Motion and shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ScrollProgressBar />
        <SiteNav />
        <MotionProvider>
          <PageLoader />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
