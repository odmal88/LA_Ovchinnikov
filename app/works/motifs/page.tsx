import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { LegacyMotifLinks } from "@/components/works/legacy-motif-links";
import { motifAnchor, motifChapters, motifGroups, publicWorks } from "@/lib/data/catalog";
import { countWorks, countMotifs, motifUrl } from "@/lib/motif-links";

export const metadata: Metadata = {
  title: "Повторяющиеся мотивы",
  description: "Весь каталог Льва Овчинникова в тематических подборках. От маяков и молов до автопортретов и натюрмортов.",
};

export default function MotifsPage() {
  return (
    <>
      <Header />
      <main id="contents" className="container mx-auto scroll-mt-24 px-4 py-10 md:px-6 md:py-14">
        <LegacyMotifLinks />
        <Link href="/works/" className="text-sm text-primary hover:underline">← Все работы</Link>
        <h1 className="mt-4 text-balance font-serif text-4xl text-heading md:text-5xl">
          Повторяющиеся мотивы
        </h1>
        <p className="mt-4 text-lg text-foreground">
          {countWorks(publicWorks.length)} · {countMotifs(motifGroups.length)}
        </p>
        <p className="mt-2 max-w-2xl text-base text-foreground">
          Одна картина может встретиться в нескольких подборках. Так, от рыбацких шхун у маяка можно перейти к другим маякам или проследить, как художник пишет мачты и снасти.
        </p>
        <nav aria-label="Разделы мотивов" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-y border-soft py-4 text-sm lg:hidden">
          {motifChapters.map(({ heading }, i) => (
            <a key={heading} href={"#section-" + i} className="py-1 text-primary underline underline-offset-4">{heading}</a>
          ))}
        </nav>
        <div className="mt-10 grid items-start gap-x-9 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
          {motifChapters.map(({ heading, groups }, i) => (
            <section key={heading} id={"section-" + i} className="scroll-mt-24" aria-labelledby={"title-" + i}>
              <h2 id={"title-" + i} className="mb-4 text-2xl text-heading">{heading}</h2>
              <div className="mb-3 flex gap-2">
                {groups.map(({ preview, name, slug }) => preview?.imageThumb && (
                  <Link key={slug} href={motifUrl(slug)} prefetch={false}
                    aria-label={name} title={name}
                    className="relative aspect-square min-w-0 flex-1 bg-card hover:outline hover:outline-primary">
                    <Image src={preview.imageThumb} alt="" fill sizes="(min-width: 1280px) 11vw, (min-width: 768px) 16vw, 30vw" className="object-contain" />
                  </Link>
                ))}
              </div>
              <ul className="divide-y divide-soft">
                {groups.map(({ name, slug, works }) => (
                  <li key={slug}>
                    <Link id={motifAnchor(name)} data-motif-link="" href={motifUrl(slug)} prefetch={false}
                      className="flex min-h-11 scroll-mt-24 items-center justify-between gap-3 py-2 text-base text-foreground underline-offset-4 hover:underline">
                      {name}
                      <span className="text-sm tabular-nums text-primary">{works.length}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <a href="#contents" className="mt-3 inline-block py-2 text-sm text-primary hover:underline md:hidden">К разделам ↑</a>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
