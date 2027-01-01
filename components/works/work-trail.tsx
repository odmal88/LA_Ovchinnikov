"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { workTrails } from "@/lib/data/catalog";
import { catalogQuery, readFilters } from "@/lib/catalog-query";
import { artworkUrl, motifUrl } from "@/lib/motif-links";

type Props = {
  id: string;
  trails: ReturnType<typeof workTrails>;
};

export function WorkTrail({ id, trails }: Props) {
  const params = useSearchParams();
  const motif = params.get("motif");
  const active = trails.find((trail) => trail.slug === motif);

  if (!active) {
    const query = catalogQuery(readFilters(params));
    return (
      <Link href={"/works/" + query + "#" + id} className="text-sm text-primary hover:underline">
        ← {query ? "К результатам поиска" : "Назад к каталогу"}
      </Link>
    );
  }

  return (
    <nav aria-label="Просмотр подборки" className="space-y-3 text-sm text-primary">
      <Link href={motifUrl(active.slug) + "#" + id} className="inline-block text-base hover:underline">
        ← К подборке «{active.name}»
      </Link>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-y border-soft">
        <div>
          {active.previous && (
            <Link href={artworkUrl(active.previous, active.slug)} className="inline-block py-3 hover:underline">
              ← Предыдущая
            </Link>
          )}
        </div>
        <span className="tabular-nums text-foreground">{active.position} из {active.total}</span>
        <div className="text-right">
          {active.next && (
            <Link href={artworkUrl(active.next, active.slug)} className="inline-block py-3 hover:underline">
              Следующая →
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
