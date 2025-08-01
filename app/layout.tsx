import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import {
  ClerkProvider,
} from '@clerk/nextjs';
import { Toaster } from "@/components/ui/sonner";

const outfitt = Outfit({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Admin CarTrip",
  description: "Rental cars by Osvaldo Ramos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={`${outfitt.variable} antialiased`}>
        <NextTopLoader color="#000"/>
        {children}
        <Toaster richColors/>
      </body>
    </html>
    </ClerkProvider>
  );
}
