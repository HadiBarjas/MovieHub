# MovieHub

A modern, responsive movie & TV discovery web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and the **TMDB API**.

**Live Demo:** [movie-hub.hadibarjas108.workers.dev](https://movie-hub.hadibarjas108.workers.dev)

---

## Features

- **Featured Hero Carousel:** Auto-rotating showcase with smooth slide transitions, `w1280` backdrop optimization, and quick watchlist/trailer actions.
- **Live Multi-Entity Search:** Real-time search across movies, TV series, and actors via server-side Next.js API routes (`/api/movies/search`) with a live preview dropdown.
- **Discover & Filters:** Browse Trending, Top Rated, Now Playing, and Upcoming titles with genre, release year, and minimum rating filters.
- **Movie, Series & Person Pages:** Dedicated `/movie/[id]` and `/person/[id]` pages with cast lists, YouTube trailer modal, collections, and similar recommendations.
- **My List & Recently Viewed:** Save favorite titles and automatically track recently viewed items in `localStorage` (accessible without sign-in).
- **Dark & Obsidian Light Mode:** Full theme support that automatically detects the user's device preference (`prefers-color-scheme`) and persists manual selection in `Settings → Appearance`.
- **Skeleton Loading States:** Theme-aware shimmer skeletons across route transitions (`loading.tsx`), search dropdown, filters, and poster images.
- **Borderless Auth UI:** Sleek Sign In / Sign Up experience with animated focus arcs and demo session management.
- **Dynamic Poster Glow:** Card hover borders and ambient glow adapt dynamically to each poster's dominant color.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data:** TMDB API (with TVMaze / demo fallback)
- **Deployment:** Cloudflare Workers

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/HadiBarjas/MovieHub.git
   cd MovieHub
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Copy `.env.example` to `.env.local` and add your free [TMDB API key](https://www.themoviedb.org/settings/api):
   ```env
   TMDB_API_KEY=your_tmdb_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
