import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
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
    <html lang="en">
      <body className={`${inter.className} min-h-screen antialiased`}>
        <WatchlistProvider>
          <div className="flex min-h-screen bg-[#050509]">
            <Sidebar />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </WatchlistProvider>
      </body>
    </html>
  );
}
