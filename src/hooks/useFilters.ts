"use client";

import { useCallback, useMemo } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { Experience } from "@/types/experience";

export function useFilters(experiences: Experience[]) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const destination = searchParams.get("destination") ?? "";

  const setParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const setSearch = useCallback(
    (value: string) => setParam("search", value),
    [setParam]
  );
  const setCategory = useCallback(
    (value: string) => setParam("category", value),
    [setParam]
  );
  const setDestination = useCallback(
    (value: string) => setParam("destination", value),
    [setParam]
  );

    const clearAll = useCallback(() => {
      router.replace(pathname, { scroll: false });
    }, [router, pathname]);

  const filteredExperiences = useMemo(() => {
    return experiences.filter((exp) => {
      // Search filter
      if (search) {
        const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
        if (!regex.test(exp.title)) return false;
      }
      // Category filter
      if (category && exp.category !== category) return false;
      // Destination filter
      if (destination && exp.destination !== destination) return false;
      return true;
    });
  }, [experiences, search, category, destination]);

  const uniqueDestinations = useMemo(() => {
    return [...new Set(experiences.map((e) => e.destination))].sort();
  }, [experiences]);

  return {
    search,
    category,
    destination,
    setSearch,
    setCategory,
    setDestination,
      clearAll,
    filteredExperiences,
    uniqueDestinations,
    hasActiveFilters: !!(search || category || destination),
  };
}