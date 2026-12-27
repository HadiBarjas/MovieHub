import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { ThemeSync } from "@/components/ThemeSync";
import { AuthProvider } from "@/context/AuthContext";
import { WatchlistProvider } from "@/context/WatchlistContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Movie Hub — Discover Cinema",
  description: "Explore trending films, search live titles, and curate your watchlist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen antialiased`}>
        <AuthProvider>
          <WatchlistProvider>
            <ThemeSync />
            <div className="flex min-h-screen flex-col bg-[#050509] md:flex-row">
              <Sidebar />
              <main className="min-w-0 flex-1 pb-20 md:pb-0">{children}</main>
            </div>
          </WatchlistProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
