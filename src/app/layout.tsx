import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Surprise Gift Studio",
  description:
    "Thoughtful gifts, beautiful surprises and memories made special.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Parisienne&family=Playfair+Display:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-blush-200 text-ink selection:bg-burgundy-800 selection:text-white">
        {children}
      </body>
    </html>
  );
}
