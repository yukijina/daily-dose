import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Shrikhand } from "next/font/google";
import "./globals.css";

const display = Shrikhand({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Daily Dose: explore supplements and plan your routine",
  description:
    "Look up what common dietary supplements are generally used for, then sort yours into a morning and evening routine.",
};

export const viewport: Viewport = { themeColor: "#1E1B4B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
