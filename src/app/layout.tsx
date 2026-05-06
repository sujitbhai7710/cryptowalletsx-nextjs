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
  title: "Arc Testnet Stats Checker - Blockchain Wallet Analytics",
  description: "Comprehensive blockchain wallet analytics tool for the Arc Testnet network. Check wallet stats, portfolio, tokens, NFTs, and more.",
  keywords: ["Arc Testnet", "blockchain", "wallet analytics", "USDC", "EVM", "web3"],
  icons: {
    icon: "/logo.svg",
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
