"use client";

import { useEffect, useMemo, useState } from "react";
import type { Work } from "@/lib/types";
import { catalogQuery, readFilters } from "@/lib/catalog-query";
import { WorkFilters, type ChapterOptions, type WorkCatalogFilters } from "./work-filters";
import { WorkGrid } from "./work-grid";
import { worksPageContent } from "@/lib/data/site-config";

interface WorksCatalogProps {
  works: Work[];
  chapters: ChapterOptions;
}

export function WorksCatalog({ works, chapters }: WorksCatalogProps) {
  const [filters, setFilters] = useState(() => readFilters(new URLSearchParams()));
  const query = catalogQuery(filters);

  useEffect(() => {
    function restore() {
      const current = readFilters(new URLSearchParams(window.location.search));
      if (!chapters.some(({ names }) => names.includes(current.topic))) current.topic = "";
      setFilters(current);
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [chapters]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (/^LO-\d+$/.test(id) && window.location.search === query) {
      document.getElementById(id)?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [query]);

  function update(filters: WorkCatalogFilters) {
    setFilters(filters);
    window.history.replaceState(null, "", window.location.pathname + catalogQuery(filters));
  }

  const filteredWorks = useMemo(() => {
    const normalize = (text: string) => text.toLowerCase().replace(/ё/g, "е");
    const searchLower = normalize(filters.search.trim());

    return works.filter((work) => {
      if (filters.topic && !work.motifs?.includes(filters.topic)) return false;
      if (filters.period !== "all" && work.period !== filters.period) {
        return false;
      }
      if (filters.genre !== "all" && work.genre !== filters.genre) {
        return false;
      }
      if (filters.technique !== "all" && work.technique !== filters.technique) {
        return false;
      }
      if (searchLower) {
        return [
          work.id,
          work.title,
          work.editorialTitle,
          work.alternateTitle,
          ...(work.motifs ?? []),
          work.descriptionShort,
          work.descriptionFull,
        ].some((value) => value && normalize(value).includes(searchLower));
      }
      return true;
    });
  }, [works, filters]);

  return (
    <>
      <div className="mb-8">
        <WorkFilters filters={filters} onFiltersChange={update} chapters={chapters} />
      </div>

      <p aria-live="polite" className="text-sm text-muted-foreground mb-6">
        {worksPageContent.foundCountLabel}: {filteredWorks.length}
      </p>

      <WorkGrid works={filteredWorks} query={query} />
    </>
  );
}
