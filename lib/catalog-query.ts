import type { WorkCatalogFilters } from "@/components/works/work-filters";
import { genreLabels, periodLabels, techniqueLabels } from "@/lib/types";

export function readFilters(params: Pick<URLSearchParams, "get">): WorkCatalogFilters {
  function option(key: string, labels: object) {
    const value = params.get(key);
    return value && Object.hasOwn(labels, value) ? value : "all";
  }
  return {
    period: option("period", periodLabels),
    genre: option("genre", genreLabels),
    technique: option("technique", techniqueLabels),
    topic: params.get("topic") || "",
    search: params.get("q") || "",
  };
}

export function catalogQuery(filters: WorkCatalogFilters) {
  const params = new URLSearchParams();
  if (filters.topic) params.set("topic", filters.topic);
  if (filters.search) params.set("q", filters.search);
  for (const key of ["period", "genre", "technique"] as const) {
    if (filters[key] !== "all") params.set(key, filters[key]);
  }
  return params.size ? "?" + params.toString() : "";
}
