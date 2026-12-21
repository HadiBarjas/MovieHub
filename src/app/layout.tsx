import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { WatchlistProvider } from "@/context/WatchlistContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Movie Hub — Discover Cinema",
  description: "Explore trending films, search the TMDB catalog, and curate your watchlist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen antialiased`}>
        <WatchlistProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
              Movie Hub &copy; 2026 &mdash; Built with Next.js &amp; TMDB API
            </footer>
          </div>
        </WatchlistProvider>
      </body>
    </html>
  );
}
