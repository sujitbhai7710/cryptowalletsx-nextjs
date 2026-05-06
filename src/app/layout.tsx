import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { ArcQueryProvider } from "@/components/query-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CryptoWalletsX - Multi-Chain Blockchain Analytics Platform",
  description: "CryptoWalletsX provides deep wallet analytics, airdrop tracking, and cross-chain insights. Comprehensive blockchain tools for Arc Testnet, SimpleChain, and beyond.",
  keywords: ["CryptoWalletsX", "cryptowalletsx.com", "blockchain", "wallet analytics", "airdrop tracker", "Arc Testnet", "SimpleChain", "SRW", "USDC", "EVM", "web3", "multi-chain", "testnet"],
  icons: {
    icon: "/logo.svg",
  },
  metadataBase: new URL('https://cryptowalletsx.com'),
  openGraph: {
    title: "CryptoWalletsX - Multi-Chain Blockchain Analytics",
    description: "Deep wallet analytics, airdrop tracking, and cross-chain insights for Arc Testnet, SimpleChain and more.",
    url: 'https://cryptowalletsx.com',
    siteName: 'CryptoWalletsX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "CryptoWalletsX - Multi-Chain Blockchain Analytics",
    description: "Deep wallet analytics, airdrop tracking, and cross-chain insights for Arc Testnet, SimpleChain and more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <ArcQueryProvider>
            {children}
            <Toaster />
          </ArcQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
