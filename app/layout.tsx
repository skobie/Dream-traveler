import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CompanionOverlay } from "@/components/features/ai/CompanionOverlay";
import { AuthProvider } from "@/contexts/AuthProvider";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dream Traveler | The Digital Concierge",
  description: "Experience the next evolution of luxury travel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        <AuthProvider>
          <ServiceWorkerRegistration />
          {children}
          <CompanionOverlay />
        </AuthProvider>
      </body>
    </html>
  );
}
