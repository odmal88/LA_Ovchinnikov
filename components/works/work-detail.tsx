import Link from "next/link";
import { Suspense } from "react";
import type { Work } from "@/lib/types";
import { publicWorks, workTrails } from "@/lib/data/catalog";
import { artworkUrl, motifUrl } from "@/lib/motif-links";
import {
  periodLabels,
  genreLabels,
  techniqueLabels,
  attributionStatusLabels,
} from "@/lib/types";
import { ImageZoom } from "./image-zoom";
import { WorkTrail } from "./work-trail";

interface WorkDetailProps {
  work: Work;
}

export function WorkDetail({ work }: WorkDetailProps) {
  const trails = workTrails(work);
  const otherPhoto = work.otherPhoto && publicWorks.find((item) => item.id === work.otherPhoto);
  const view = work.inscriptionView;
  const source = view && work.imageDetails?.[view.detailIndex];
  const hasArchiveInfo =
    Boolean(work.signature) ||
    Boolean(work.provenance) ||
    Boolean(work.condition) ||
    Boolean(work.inscriptions?.length || source);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
      <div>
        <ImageZoom src={work.imageFull} alt={work.editorialTitle || work.title} className="w-full" />
      </div>

      <div>
        <div className="mb-6">
          <Suspense fallback={<Link href="/works/" className="text-sm text-primary">← Назад к каталогу</Link>}>
            <WorkTrail id={work.id} trails={trails} />
          </Suspense>
        </div>

        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4 text-balance">
          {work.title}
        </h1>

        {work.titleNote && (
          <p className="mb-3 text-muted-foreground">
            {work.titleNote}{work.editorialTitle && " — «" + work.editorialTitle + "»"}
          </p>
        )}
        {work.alternateTitle && (
          <p className="mb-3 text-muted-foreground">Другое название — «{work.alternateTitle}»</p>
        )}
        {otherPhoto && (
          <p className="mb-3 text-sm text-muted-foreground">
            В каталоге есть{" "}
            <Link href={artworkUrl(otherPhoto.slug)} className="text-primary underline underline-offset-4">
              другая фотография этой же работы ({otherPhoto.id})
            </Link>.
          </p>
        )}
        <p className="text-lg text-muted-foreground mb-6">{work.artist}</p>

        <div className="space-y-4 mb-8">
          {(!work.motif || work.date) && (
            <MetaRow label="Дата" value={work.date || periodLabels[work.period]} />
          )}
          {(!work.motif || work.technique !== "unknown") && (
            <MetaRow label="Техника" value={techniqueLabels[work.technique]} />
          )}
          {work.material && <MetaRow label="Материал" value={work.material} />}
          {work.dimensions && <MetaRow label="Размер" value={work.dimensions} />}
          <MetaRow label="Жанр" value={genreLabels[work.genre]} />
          {trails.length > 0 && (
            <div className="flex flex-col gap-1 text-sm sm:flex-row sm:gap-4">
              <span className="min-w-[100px] font-medium">{trails.length === 1 ? "Мотив" : "Мотивы"}</span>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {trails.map(({ name, slug }) => (
                  <li key={slug}>
                    <Link href={motifUrl(slug)} className="inline-block py-1 text-primary underline underline-offset-4 hover:text-foreground sm:py-0">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {work.place && <MetaRow label="Место" value={work.place} />}
        </div>

        {(work.descriptionShort || work.descriptionFull) && (
          <div className="mb-8 space-y-4">
            <h2 className="font-medium text-foreground mb-2">Описание</h2>
            {work.descriptionShort && (
              <p className="text-muted-foreground leading-relaxed">
                {work.descriptionShort}
              </p>
            )}
            {work.descriptionFull?.split(/\n\n+/).map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {hasArchiveInfo && (
          <div className="mb-8 border-t border-soft pt-6">
            <h2 className="font-medium text-foreground mb-3">Архивные сведения</h2>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              {work.signature && <p>{work.signature}</p>}
              {work.provenance && (
                <p>{work.provenance.startsWith("Собрание ") ? work.provenance : "Собрание: " + work.provenance}</p>
              )}
              {work.condition && <p>Состояние: {work.condition}</p>}
              {work.inscriptions?.length ? (
                <ul className="list-disc pl-5 space-y-2">
                  {work.inscriptions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {view && source && (
                <details>
                  <summary className="cursor-pointer py-2 text-primary underline underline-offset-4">
                    {view.second ? "Посмотреть обе надписи на обороте" : "Посмотреть надпись на обороте"}
                  </summary>
                  {[view, view.second].map((crop, index) => crop && (
                    <svg
                      key={crop.viewBox}
                      className="my-2 block w-full"
                      viewBox={crop.viewBox}
                      role="img"
                      aria-label={`Надпись на обороте картины «${work.title}», фрагмент ${index + 1}`}
                    >
                      <image href={source} width={view.width} height={view.height} transform={`rotate(${crop.rotation})`} />
                    </svg>
                  ))}
                  <a href={source} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
                    Открыть фотографию целиком
                  </a>
                </details>
              )}
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-soft">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Статус сведений:</span>{" "}
            {attributionStatusLabels[work.attributionStatus]}
          </p>
          <p className="text-xs text-muted-foreground mt-2">ID: {work.id}</p>
        </div>
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;

  return (
    <div className="flex flex-col sm:flex-row sm:gap-4">
      <span className="text-sm font-medium text-foreground min-w-[100px]">
        {label}
      </span>
      <span className="text-sm text-muted-foreground">{value}</span>
    </div>
  );
}
