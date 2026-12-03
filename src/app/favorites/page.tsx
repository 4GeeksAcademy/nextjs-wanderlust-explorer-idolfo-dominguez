"use client";

import { experiences } from "@/data/experiences";
import { useFavorites } from "@/lib/favorites-context";
import ExperienceCard from "@/components/ExperienceCard";
import Link from "next/link";

export default function FavoritesPage() {
  const { favoriteIds, onToggleFavorite } = useFavorites();
  const favoriteExperiences = experiences.filter((e) =>
    favoriteIds.has(e.id)
  );

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          My Favorites
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {favoriteExperiences.length} saved experience
          {favoriteExperiences.length !== 1 ? "s" : ""}
        </p>
      </div>

      {favoriteExperiences.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1}
            stroke="currentColor"
            className="mb-4 h-16 w-16 text-zinc-300 dark:text-zinc-700"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
          <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
            No favorites yet
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Start exploring and save experiences you love!
          </p>
          <Link
            href="/experiences"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-teal-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400"
          >
            Browse Experiences
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteExperiences.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}