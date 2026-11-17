import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jimkelly Mutua | Software Engineer",
  description:
    "Software engineer building mobile, web and systems software. Flutter, TypeScript, Next.js and Modern C++.",
  metadataBase: new URL("https://sleepersubject13.github.io"),
  openGraph: {
    title: "Jimkelly Mutua | Software Engineer",
    description: "A selection of things I've built, the systems behind them, and what I'm exploring next.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
