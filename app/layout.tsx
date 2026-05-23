import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Arlington Kids — Family Activities & Events",
  description: "Discover family-friendly events, activities, and places to explore in Arlington, Virginia. Curated daily by local parents.",
  keywords: "Arlington VA, kids activities, family events, things to do with kids, Arlington parks, family-friendly Arlington",
  openGraph: {
    title: "Arlington Kids — Family Activities & Events",
    description: "Discover family-friendly events and activities in Arlington, Virginia.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 page-enter">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
