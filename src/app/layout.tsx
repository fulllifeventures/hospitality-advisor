import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Hospitality Advisor | Expert Guidance for Hospitality Finances",
    template: "%s | Hospitality Advisor",
  },
  description:
    "AI-driven insights and expert articles to help hospitality professionals succeed with financial management, budgeting, revenue optimization, and more.",
  keywords: [
    "hospitality finance",
    "hotel budgeting",
    "restaurant financial management",
    "hospitality accounting",
    "revenue management",
    "hospitality industry",
  ],
  authors: [{ name: "Hospitality Advisor" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Hospitality Advisor",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sourceSerif.variable} ${inter.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
