import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/layout";
import { WorkDetail } from "@/components/works/work-detail";
import { publicWorks } from "@/lib/data/catalog";
import { siteConfig } from "@/lib/data/site-config";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

function findWorkBySlug(slug: string) {
  return publicWorks.find((work) => work.slug === slug);
}

export async function generateStaticParams() {
  return publicWorks.map((work) => ({
    slug: work.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = findWorkBySlug(slug);

  if (!work) {
    return {
      title: "Работа не найдена",
    };
  }

  return {
    title: work.editorialTitle
      ? work.title + " · " + work.editorialTitle + " (ред.)"
      : work.title,
    description:
      work.descriptionShort ||
      `${work.title} — произведение ${siteConfig.artistName}`,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = findWorkBySlug(slug);

  if (!work || !work.isPublic) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <WorkDetail work={work} />
        </div>
      </main>
      <Footer />
    </>
  );
}
