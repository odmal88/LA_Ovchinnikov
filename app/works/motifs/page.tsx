import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { WorkGrid } from "@/components/works/work-grid";
import { motifAnchor, motifs, publicMotifWorks } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "Повторяющиеся мотивы",
  description: "Работы Льва Овчинникова, объединённые по мотивам. От маяков и молов до портретов и зимних пейзажей.",
};

export default function MotifsPage() {
  const groups = motifs.map((name) => ({
    name,
    anchor: motifAnchor(name),
    works: publicMotifWorks.filter((work) => work.motif === name),
  }));

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div id="contents" className="scroll-mt-24">
            <Link href="/works" className="text-sm text-primary hover:underline">
              ← Все работы
            </Link>
            <h1 className="mt-5 font-serif text-4xl md:text-5xl text-heading">
              Повторяющиеся мотивы
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              {publicMotifWorks.length} работ Льва Овчинникова · {groups.length} мотивов
            </p>
            <nav aria-label="Выбрать мотив" className="my-8 border-y border-soft py-6">
              <ol className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {groups.map(({ name, anchor, works }) => (
                  <li key={name}>
                    <a
                      className="flex items-baseline justify-between gap-2 py-2 text-primary hover:underline underline-offset-4"
                      href={"#" + anchor}
                    >
                      {name}
                      <span className="text-xs tabular-nums text-muted-foreground">{works.length}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          {groups.map(({ name, anchor, works }) => (
            <section id={anchor} key={name} className="scroll-mt-24 mt-12" aria-labelledby={anchor + "-title"}>
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
                <h2 id={anchor + "-title"} className="font-serif text-3xl text-heading">{name}</h2>
                <a className="text-sm text-primary hover:underline" href="#contents">
                  К списку мотивов ↑
                </a>
              </div>
              <WorkGrid works={works} />
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
