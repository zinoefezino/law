import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import PreviewBranding from "@/components/PreviewBranding";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sterling & Associates | Law Firm in Warri, Delta State",
  description:
    "Sample website for a Warri law firm covering land and property, CAC company registration, family matters, debt recovery and tenancy. Book a consultation on WhatsApp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        <PreviewBranding />
      </body>
    </html>
  );
}
