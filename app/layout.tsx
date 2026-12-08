import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const chakraPetch = localFont({
  src: [
    { path: "./fonts/chakra-petch-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/chakra-petch-700.woff2", weight: "700", style: "normal" }
  ],
  display: "swap",
  variable: "--font-display"
});

const ibmPlexSans = localFont({
  src: "./fonts/ibm-plex-sans-400.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-sans"
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-mono-600.woff2", weight: "600", style: "normal" }
  ],
  display: "swap",
  variable: "--font-mono"
});

const silkscreen = localFont({
  src: [
    { path: "./fonts/silkscreen-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/silkscreen-700.woff2", weight: "700", style: "normal" }
  ],
  display: "swap",
  variable: "--font-pixel"
});

export const metadata: Metadata = {
  title: "Jimkelly Nzioka | Software Engineer",
  description:
    "Software developer building across Modern C++ and concurrent systems, Flutter mobile applications, TypeScript web platforms, and Solidity smart contracts.",
  metadataBase: new URL("https://sleepersubject13.github.io"),
  openGraph: {
    title: "Jimkelly Nzioka | Software Engineer",
    description:
      "Projects, smart contract engineering, ETHGlobal Brussels recognition, and systems programming work by Jimkelly Nzioka.",
    type: "website",
    url: "https://sleepersubject13.github.io"
  },
  twitter: {
    card: "summary_large_image",
    title: "Jimkelly Nzioka | Software Engineer",
    description:
      "Modern C++ concurrency, Flutter, TypeScript, and Solidity smart contracts."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${chakraPetch.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} ${silkscreen.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
