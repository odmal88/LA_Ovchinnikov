import Link from "next/link";
import Image from "next/image";
import { artworkUrl } from "@/lib/motif-links";
import { cn } from "@/lib/utils";
import type { Work } from "@/lib/types";
import { periodLabels, techniqueLabels } from "@/lib/types";
import { PlaceholderImage } from "@/components/shared/placeholder-image";

interface WorkCardProps {
  work: Work;
  motif?: string;
  query?: string;
  className?: string;
  priority?: boolean;
}

export function WorkCard({ work, motif, query = "", className, priority = false }: WorkCardProps) {
  const hasImage = work.imageThumb || work.imageFull;

  return (
    <Link
      id={work.id}
      href={artworkUrl(work.slug, motif) + query}
      prefetch={false}
      className={cn(
        "group block scroll-mt-24 target:outline-2 target:outline-offset-2 target:outline-primary overflow-hidden border border-soft bg-card [border-width:1px]",
        "transition-all duration-300 hover:border-primary",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-soft bg-placeholder">
        {hasImage ? (
          <Image
            src={work.imageThumb || work.imageFull || ""}
            alt={work.editorialTitle || work.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <PlaceholderImage
            aspectRatio="auto"
            className="h-full w-full rounded-none border-0"
            size="sm"
          />
        )}
      </div>

      <div className="p-4">
        <h3 className="mb-2 font-serif text-[14px] font-normal text-heading line-clamp-2 transition-colors group-hover:text-primary">
          {work.editorialTitle || work.title}
        </h3>
        {work.titleNote && (
          <p className="mb-1 text-xs text-muted-foreground">
            {work.editorialTitle ? work.title + " · название редакции" : work.titleNote}
          </p>
        )}

        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] italic text-primary">
          {work.date && <span>{work.date}</span>}
          {!work.motif && !work.date && work.period && <span>{periodLabels[work.period]}</span>}
          {(!work.motif || work.technique !== "unknown") && (
            <span>{techniqueLabels[work.technique]}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
