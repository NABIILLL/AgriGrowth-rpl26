import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { ClerkProvider } from '@clerk/nextjs'
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agrigrowth Monitor",
  description: "Agricultural growth tracker wireframes and dashboard views.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <ClerkProvider>
          {children}
          <Toaster position="top-center" />

          {/* Start of BugPin Widget */}
          <Script
            src={process.env.NEXT_PUBLIC_BUGPIN_URL || "http://localhost:7300/widget.js"}
            data-api-key={process.env.NEXT_PUBLIC_BUGPIN_API_KEY || "proj_00f0bd5c4c4f43bd84f089bca9370608"}
            strategy="afterInteractive"
          />
          {/* End of BugPin Widget */}
        </ClerkProvider>
      </body>
    </html>
  );
}
