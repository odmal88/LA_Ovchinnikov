import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { WorksCatalog } from "@/components/works";
import Link from "next/link";
import { publicWorks, motifChapters, motifGroups } from "@/lib/data/catalog";
import { countWorks, countMotifs } from "@/lib/motif-links";
import { worksPageContent } from "@/lib/data/site-config";

export const metadata: Metadata = {
  title: worksPageContent.title,
  description: worksPageContent.metadataDescription,
};

export default function WorksPage() {
  return (
    <>
      <Header />
      <main className="pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-6">
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
              {worksPageContent.title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {worksPageContent.description}
            </p>
            <Link
              href="/works/motifs/"
              className="mt-5 inline-block text-primary underline underline-offset-4 hover:text-foreground"
            >
              По мотивам · {countWorks(publicWorks.length)} · {countMotifs(motifGroups.length)} →
            </Link>
          </div>

          <details className="mb-6 border-y border-soft">
            <summary className="cursor-pointer py-3 text-base text-heading hover:underline">
              Книжная графика · «Конёк-Горбунок» и «Репка»
            </summary>
            <section
              id="book-illustrations"
              aria-labelledby="book-illustrations-title"
              className="scroll-mt-24 pb-5"
            >
              <h2 id="book-illustrations-title" className="font-serif text-3xl text-heading">
                Книжная графика
              </h2>
              <p className="mt-2 text-muted-foreground">
                Иллюстрации Льва Авксентьевича Овчинникова, известные по опубликованным репродукциям.
              </p>
              <ul className="mt-5 grid gap-4 md:grid-cols-2">
                <li className="border border-soft bg-card p-5">
                  <h3 className="font-serif text-2xl text-heading">Иллюстрация к сказке «Конёк-Горбунок»</h3>
                  <p className="mt-2 text-foreground">
                    Летящий конёк со всадником под звёздами и месяцем. В пособии иллюстрация
                    подписана именем Л. Овчинникова (рис. 24).
                  </p>
                </li>
                <li className="border border-soft bg-card p-5">
                  <h3 className="font-serif text-2xl text-heading">Иллюстрация к сказке «Репка»</h3>
                  <p className="mt-2 text-foreground">
                    Крупная репка в центре, вокруг неё стилизованные растения и маленькие фигуры.
                    В пособии иллюстрация подписана именем Л. Овчинникова (рис. 25).
                  </p>
                </li>
              </ul>
              <p className="mt-5 text-sm text-muted-foreground">
                Источник: Л. П. Постоногова. Уроки изобразительного искусства в первом классе.
                Уфа, 1985. С. 46, рис. 24–25.{" "}
                <a className="underline underline-offset-4" href="https://pubsrv.uraic.ru/ECD/DX/0007625.pdf#page=48">
                  Посмотреть репродукции в издании
                </a>.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                1985 год относится к изданию, а не к созданию работ. Для «Конька-Горбунка»
                соответствие конкретному листу минской выставки, оттиску 1967 года и открыткам
                издательства «Аврора» не установлено.{" "}
                <a className="underline underline-offset-4" href="https://spbarchives.ru/infres/-/archive/cgali/R-450">
                  Фонд издательства «Аврора» в ЦГАЛИ Санкт-Петербурга
                </a>.
              </p>
            </section>
          </details>

          <WorksCatalog
            works={publicWorks.map(({ id, slug, artist, title, editorialTitle, alternateTitle, titleNote,
              date, genre, technique, period, imageThumb, imageFull, motif, motifs, descriptionShort, descriptionFull, attributionStatus, isPublic }) => ({
              id, slug, artist, title, editorialTitle, alternateTitle, titleNote, date, genre, technique,
              period, imageThumb, imageFull, motif, motifs, descriptionShort, descriptionFull, attributionStatus, isPublic,
            }))}
            chapters={motifChapters.map(({ heading, groups }) => ({
              heading, names: groups.map((group) => group.name),
            }))}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
