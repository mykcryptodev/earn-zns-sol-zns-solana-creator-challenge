import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZNS Solana Creator Challenge | Launch on ZNS Launchpad",
  description:
    "Complete creator submission for the ZNS Solana Creator Challenge — no-code token launches on Solana via Meteora DBC, AI-powered branding, and creator economics.",
  openGraph: {
    title: "ZNS Solana Creator Challenge",
    description:
      "Launch tokens on Solana in one click with ZNS Launchpad. Creator playbook, content kit, and $PADFROG token concept.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
