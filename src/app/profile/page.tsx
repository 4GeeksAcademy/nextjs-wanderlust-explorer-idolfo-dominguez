"use client";

import { useFavorites } from "@/lib/favorites-context";

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Profile
      </h1>

      {/* Mock user card */}
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:text-left">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-3xl font-bold text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
          JD
        </div>
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Jamie Doe
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            jamie.doe@wanderlustlabs.com
          </p>
          <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
            Explorer since 2025
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Favorites", value: favoriteIds.size },
          { label: "Trips Planned", value: 0 },
          { label: "Countries Visited", value: 0 },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-zinc-200 bg-white p-6 text-center dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* About section */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">About</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Curious traveler and experience seeker. Always looking for the next
          adventure — whether it's hiking through national parks, sampling
          street food in bustling markets, or discovering hidden cultural gems.
          This is where I keep track of experiences I want to try around the
          world.
        </p>
      </div>
    </div>
  );
}