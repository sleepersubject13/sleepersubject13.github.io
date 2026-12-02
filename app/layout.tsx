import type { Metadata } from "next";
import {
  Chakra_Petch,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Silkscreen
} from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display"
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans"
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono"
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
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
