import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OSS Quick Start — AI-Powered Onboarding Guide Generator",
  description: "Analyze any open-source GitHub repository and generate a developer-friendly Quick Start Guide powered by Claude AI.",
  keywords: ["open source", "github", "onboarding", "claude", "ai", "developer tools"],
  authors: [{ name: "Madinkaa" }],
  openGraph: {
    title: "OSS Quick Start",
    description: "AI-powered assistant for open-source onboarding",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
