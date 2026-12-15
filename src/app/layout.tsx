import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Literata } from "next/font/google";
import { SiteHeader } from "./site-header";
import "./globals.css";

// Interface font, made for low-vision readers. "Next" adds many more accented
// letters than the original (e.g. Vietnamese, Turkish, Polish).
const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin", "latin-ext"],
});

// A serif made for long reading, used for card text.
const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${atkinson.variable} ${literata.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-base">
        <SiteHeader />
        <main className="mx-auto w-full max-w-2xl flex-1 px-6 pt-8 pb-20 sm:pt-12">{children}</main>
      </body>
    </html>
  );
}
