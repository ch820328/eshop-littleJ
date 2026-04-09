import type { Metadata } from "next";
import { Quicksand, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/toaster";

const quicksand = Quicksand({ 
  subsets: ["latin"], 
  variable: "--font-quicksand",
  weight: ["400", "500", "600", "700"]
});

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-outfit",
  weight: ["700", "800", "900"] 
});

export const metadata: Metadata = {
  title: "Little.J | Sunny Baby & Mother Gifts",
  description: "Nurturing, customized laser-engraved gifts for your little ones.",
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NextTopLoader from 'nextjs-toploader';
import ThemeProvider from "@/components/providers/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${quicksand.variable} ${outfit.variable} font-rounded flex flex-col min-h-screen bg-background`}>
        <NextTopLoader color="#Fbbf24" showSpinner={false} />
        <Providers>
          <ThemeProvider>
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <Toaster />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
