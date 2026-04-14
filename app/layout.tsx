import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Overdrive Rules — Elite Entertainment Coach Standards",
  description:
    "The overdrive rules every entertainment coach driver and tour manager needs to know. Miles, hours, co-driver rules, and 70-hour clock — explained straight.",
  keywords: [
    "overdrive rules",
    "entertainment coach driver",
    "tour bus overdrive",
    "bus driver overdrive pay",
    "450 mile overdrive",
    "co-driver rules",
    "70 hour work week driver",
    "ELD logging tour bus",
  ],
  openGraph: {
    title: "Overdrive Rules — Elite Entertainment Coach Standards",
    description:
      "The overdrive rules every entertainment coach driver and tour manager needs to know.",
    type: "website",
    locale: "en_US",
  },
  metadataBase: new URL("https://overdriverules.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body
        className="min-h-screen flex flex-col font-sans"
        style={{ backgroundColor: "#0d0d0d" }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
