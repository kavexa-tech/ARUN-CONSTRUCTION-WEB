
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Arun Construction | Building Excellence Since 1999",
  description:
    "Arun Construction in Kadathur provides residential and commercial construction services with quality workmanship and 27 years of experience.",
  keywords: [
    "Arun Construction",
    "Construction Company in Kadathur",
    "Building Contractors in Dharmapuri",
    "Residential Construction",
    "Commercial Construction",
  ],
  openGraph: {
    title: "Arun Construction | Building Excellence. Creating Trust.",
    description:
      "Quality residential and commercial construction in Kadathur since 1999.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
