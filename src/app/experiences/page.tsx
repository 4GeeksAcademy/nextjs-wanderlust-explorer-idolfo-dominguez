"use client";

import { Suspense } from "react";
import { experiences } from "@/data/experiences";
import { useFilters } from "@/hooks/useFilters";
import { useFavorites } from "@/lib/favorites-context";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import ExperienceCard from "@/components/ExperienceCard";

function ExplorerContent() {
  const { favoriteIds, onToggleFavorite } = useFavorites();
  const {
    search,
    category,
    destination,
    setSearch,
    setCategory,
    setDestination,
      clearAll,
    filteredExperiences,
    uniqueDestinations,
  } = useFilters(experiences);

    const handleClearAll = () => {
      clearAll();
    };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Explore Experiences
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {filteredExperiences.length} of {experiences.length} experiences
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
                  search={search}
          category={category}
          destination={destination}
          destinations={uniqueDestinations}
          onCategoryChange={setCategory}
          onDestinationChange={setDestination}
                  onClearAll={handleClearAll}
        />
      </div>

      {filteredExperiences.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
            No results found
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Try adjusting your search or filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredExperiences.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              isFavorite={favoriteIds.has(exp.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ExplorerPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center py-20">
          <p className="text-zinc-500">Loading experiences...</p>
        </div>
      }
    >
      <ExplorerContent />
    </Suspense>
  );
}