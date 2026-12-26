import Image from "next/image";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { MovieCard } from "@/components/MovieCard";
import { getPersonDetails } from "@/lib/tmdb";

interface PersonPageProps {
  params: Promise<{ id: string }>;
}

export default async function PersonDetailPage({ params }: PersonPageProps) {
  const { id } = await params;
  const personId = Number(id);
  if (Number.isNaN(personId)) {
    notFound();
  }

  const person = await getPersonDetails(personId);
  if (!person) {
    notFound();
  }

  const photoUrl = person.profile_path
    ? `https://image.tmdb.org/t/p/w500${person.profile_path}`
    : null;

  return (
    <div className="min-h-screen bg-[#0f1015] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <div>
          <BackButton />

          <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-start md:gap-8">
            <div className="relative mx-auto aspect-[2/3] w-44 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl sm:w-52 md:mx-0 md:w-full">
              {photoUrl ? (
                <Image
                  src={photoUrl}
                  alt={person.name}
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 768px) 176px, 220px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-zinc-500">
                  No Photo
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <span className="inline-block rounded-full border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 px-3 py-1 text-[11px] font-semibold text-[#c4b5fd]">
                  {person.known_for_department}
                </span>
                <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {person.name}
                </h1>
              </div>

              {(person.birthday || person.place_of_birth) && (
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-400">
                  {person.birthday && <span>Born: {person.birthday}</span>}
                  {person.place_of_birth && <span>{person.place_of_birth}</span>}
                </div>
              )}

              <p className="max-w-3xl text-xs leading-relaxed text-zinc-300/85 sm:text-sm">
                {person.biography || "No biography available."}
              </p>
            </div>
          </div>
        </div>

        {person.credits.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Known For</h2>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {person.credits.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
