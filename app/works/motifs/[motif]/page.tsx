import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/layout";
import { WorkGrid } from "@/components/works/work-grid";
import { motifGroups } from "@/lib/data/catalog";
import { countWorks, motifUrl } from "@/lib/motif-links";

type Props = { params: Promise<{ motif: string }> };

export function generateStaticParams() {
  return motifGroups.map(({ slug }) => ({ motif: slug }));
}

async function getGroup({ params }: Props) {
  const { motif } = await params;
  return motifGroups.find((group) => group.slug === motif) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const group = await getGroup(props);
  return { title: group.name, description: group.intro };
}

export default async function MotifPage(props: Props) {
  const group = await getGroup(props);
  const position = motifGroups.indexOf(group);
  const next = motifGroups[(position + 1) % motifGroups.length];

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-10 md:px-6 md:py-14">
        <div className="mb-7 border-b border-soft pb-6">
          <div className="flex items-center justify-between gap-4 text-sm text-primary">
            <Link href="/works/motifs/" className="hover:underline">← Все мотивы</Link>
            <span>{countWorks(group.works.length)}</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl text-heading md:text-5xl">{group.name}</h1>
          <p className="mt-4 max-w-2xl text-pretty text-base text-foreground md:text-lg">{group.intro}</p>
        </div>
        <WorkGrid works={group.works} motif={group.slug} />
        <nav aria-label="Другие подборки" className="mt-10 flex flex-wrap justify-between gap-4 border-t border-soft pt-5 text-base text-primary">
          <Link href="/works/motifs/" className="hover:underline">← Все мотивы</Link>
          <Link href={motifUrl(next.slug)} className="hover:underline">{next.name} →</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
