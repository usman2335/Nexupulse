"use client";
import "./globals.css";
import { ThemeProvider } from "@/components/Theme/ThemeProvider";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";
import Navbar from "@/components/Nav/Navbar";

import { Inter, Raleway } from "next/font/google";
import localFont from "next/font/local";
import LightRays from "@/blocks/Backgrounds/LightRays/LightRays";

const satoshi = localFont({
  src: [
    {
      path: "../fonts/Satoshi-Variable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-body",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-heading",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${inter.variable} ${raleway.variable}`}
      suppressHydrationWarning
    >
      <head />
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div
            className="inset-0 z-[-1]"
            style={{ width: "100%", height: "1000px", position: "fixed" }}
          >
            <LightRays
              raysOrigin="top-center"
              raysColor="#d9a854"
              raysSpeed={1.1}
              lightSpread={1.3}
              rayLength={3}
              followMouse={true}
              mouseInfluence={0.1}
              noiseAmount={0.1}
              distortion={0.05}
              className="custom-rays"
            />
          </div>
          <Navbar />

          {children}
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
