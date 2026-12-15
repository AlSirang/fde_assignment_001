import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Kalam } from "next/font/google";
import { SiteHeader } from "./site-header";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Handwriting, used only for what is written on a card.
const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${atkinson.variable} ${kalam.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-base">
        <SiteHeader />
        <main className="mx-auto w-full max-w-2xl flex-1 px-6 pt-8 pb-20 sm:pt-12">{children}</main>
      </body>
    </html>
  );
}
