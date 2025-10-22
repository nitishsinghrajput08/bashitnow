import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/contexts/AuthContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BashItNow - Event Décor at Your Doorstep in 60 Minutes!",
  description: "We Create, You Celebrate — Professional event decoration services delivered to your doorstep in just 60 minutes. Book now for birthdays, anniversaries, corporate events, and more!",
  keywords: "event decoration, party planning, birthday decoration, anniversary setup, corporate events, quick decoration service",
  authors: [{ name: "BashItNow Team" }],
  creator: "BashItNow",
  publisher: "BashItNow",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="BashItNow" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
