/** Reusable theme-aware skeleton placeholders matching MovieHub layouts. */

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton-box rounded-xl ${className}`} />;
}

export function MovieCardSkeleton({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return <div className="skeleton-box h-32 rounded-2xl sm:h-36" />;
  }

  return (
    <div className="glass-card flex flex-col overflow-hidden rounded-2xl">
      <div className="skeleton-box aspect-[2/3] w-full shrink-0 rounded-none" />
      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="space-y-2">
          <div className="skeleton-box h-4 w-3/4 rounded-md" />
          <div className="skeleton-box h-3 w-full rounded-md" />
          <div className="skeleton-box h-3 w-2/3 rounded-md" />
        </div>
        <div className="skeleton-box mt-4 h-3 w-12 rounded-md" />
      </div>
    </div>
  );
}

export function MovieGridSkeleton({
  count = 8,
  compact = false,
}: {
  count?: number;
  compact?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, idx) => (
        <MovieCardSkeleton key={idx} compact={compact} />
      ))}
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050509]">
      {/* Hero Banner Skeleton */}
      <section className="relative min-h-[420px] overflow-hidden border-b border-white/10 px-6 py-10 sm:min-h-[460px] sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          <div className="hidden sm:block">
            <div className="skeleton-box h-11 w-full max-w-md rounded-full" />
          </div>
          <div className="mt-10 max-w-2xl space-y-4">
            <div className="skeleton-box h-6 w-28 rounded-full" />
            <div className="skeleton-box h-10 w-3/4 rounded-xl sm:h-12" />
            <div className="skeleton-box h-4 w-full rounded-md" />
            <div className="skeleton-box h-4 w-2/3 rounded-md" />
            <div className="flex gap-3 pt-2">
              <div className="skeleton-box h-11 w-36 rounded-full" />
              <div className="skeleton-box h-11 w-11 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Continue Watching Section Skeleton */}
      <section className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-10">
        <div className="mb-5 flex items-center justify-between">
          <div className="skeleton-box h-6 w-48 rounded-lg" />
          <div className="skeleton-box h-4 w-16 rounded-md" />
        </div>
        <MovieGridSkeleton count={4} compact />
      </section>
    </div>
  );
}

export function DiscoverSkeleton() {
  return (
    <div className="min-h-screen bg-[#0f1015] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-2">
          <div className="skeleton-box h-9 w-44 rounded-lg" />
          <div className="skeleton-box h-4 w-72 rounded-md" />
        </div>

        {/* Category & Genre Pills */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton-box h-9 w-28 rounded-full" />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="skeleton-box h-8 w-20 rounded-full" />
            ))}
          </div>
        </div>

        <MovieGridSkeleton count={8} />
      </div>
    </div>
  );
}

export function MovieDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[#0f1015]">
      <section className="relative overflow-hidden bg-[#0f1015]">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-12">
          <div className="skeleton-box mb-6 h-9 w-24 rounded-full" />

          <div className="grid gap-6 md:grid-cols-[240px_1fr] md:items-start md:gap-8">
            <div className="skeleton-box mx-auto aspect-[2/3] w-44 rounded-2xl sm:w-52 md:mx-0 md:w-full" />

            <div className="space-y-4">
              <div className="flex gap-2">
                <div className="skeleton-box h-6 w-20 rounded-full" />
                <div className="skeleton-box h-6 w-16 rounded-full" />
                <div className="skeleton-box h-6 w-24 rounded-full" />
              </div>
              <div className="skeleton-box h-10 w-2/3 rounded-xl" />
              <div className="space-y-2 pt-1">
                <div className="skeleton-box h-4 w-full rounded-md" />
                <div className="skeleton-box h-4 w-5/6 rounded-md" />
                <div className="skeleton-box h-4 w-3/5 rounded-md" />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="skeleton-box h-11 w-36 rounded-full" />
                <div className="skeleton-box h-11 w-36 rounded-full" />
                <div className="skeleton-box h-11 w-11 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8">
        <div className="space-y-4">
          <div className="skeleton-box h-6 w-32 rounded-lg" />
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="w-28 shrink-0 space-y-2">
                <div className="skeleton-box aspect-[2/3] w-full rounded-xl" />
                <div className="skeleton-box h-3.5 w-4/5 rounded-md" />
                <div className="skeleton-box h-3 w-3/5 rounded-md" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="skeleton-box h-6 w-40 rounded-lg" />
          <MovieGridSkeleton count={4} />
        </div>
      </div>
    </div>
  );
}

export function PersonDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[#0f1015] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <div>
          <div className="skeleton-box mb-6 h-9 w-24 rounded-full" />

          <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-start md:gap-8">
            <div className="skeleton-box mx-auto aspect-[2/3] w-44 rounded-2xl sm:w-52 md:mx-0 md:w-full" />

            <div className="space-y-4">
              <div className="skeleton-box h-6 w-24 rounded-full" />
              <div className="skeleton-box h-10 w-64 rounded-xl" />
              <div className="space-y-2 pt-2">
                <div className="skeleton-box h-4 w-full rounded-md" />
                <div className="skeleton-box h-4 w-full rounded-md" />
                <div className="skeleton-box h-4 w-4/5 rounded-md" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="skeleton-box h-6 w-32 rounded-lg" />
          <MovieGridSkeleton count={4} />
        </div>
      </div>
    </div>
  );
}

export function PageGridSkeleton() {
  return (
    <div className="min-h-screen bg-[#0f1015] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-2">
          <div className="skeleton-box h-9 w-48 rounded-lg" />
          <div className="skeleton-box h-4 w-64 rounded-md" />
        </div>
        <MovieGridSkeleton count={8} />
      </div>
    </div>
  );
}

export function SearchDropdownSkeleton() {
  return (
    <ul className="divide-y divide-white/[0.06]">
      {Array.from({ length: 4 }).map((_, idx) => (
        <li key={idx} className="flex items-center gap-3 px-4 py-2.5">
          <div className="skeleton-box h-12 w-9 shrink-0 rounded-md" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="skeleton-box h-3.5 w-3/5 rounded-md" />
            <div className="skeleton-box h-2.5 w-1/3 rounded-md" />
          </div>
        </li>
      ))}
    </ul>
  );
}
