import type { Work } from "@/lib/types";
import { getPublicWorks } from "./works";
import { extraWorks } from "./works-extra";
import { archiveWorks } from "./works-archive";
import { motifWorks } from "./works-motifs";
import { motifEditions } from "./motif-editions";

const sources = [...getPublicWorks(), ...extraWorks, ...archiveWorks, ...motifWorks];
export const publicWorks = sources
  .filter((work) => work.isPublic)
  .map((work) => ({ ...work, motifs: [] as string[] }));

const byId = new Map(publicWorks.map((work) => [work.id, work]));
if (byId.size !== publicWorks.length) throw new Error("Повтор номера в каталоге");

function requireWork(number: number) {
  const id = "LO-" + String(number).padStart(3, "0");
  const work = byId.get(id);
  if (!work) throw new Error("Нет открытой карточки " + id);
  return work;
}

export function motifAnchor(name: string) {
  return name.toLowerCase().replace(/ +/g, "-");
}

export const motifChapters = motifEditions.map(({ heading, groups }) => ({
  heading,
  groups: groups.map(({ name, slug, intro, ids, previewId }) => {
    const works = [
      ...publicWorks.filter((work) => work.motif === name),
      ...ids.map(requireWork),
    ];
    const preview = previewId ? requireWork(previewId) : undefined;
    if (!works.length || new Set(works).size !== works.length ||
        (preview && !works.includes(preview))) {
      throw new Error("Проверьте состав подборки «" + name + "»");
    }
    for (const work of works) work.motifs.push(name);
    return { name, slug, intro, preview, works };
  }),
}));

export const motifGroups = motifChapters.flatMap((chapter) => chapter.groups);
const byName = new Map(motifGroups.map((group) => [group.name, group]));
if (byName.size !== motifGroups.length ||
    new Set(motifGroups.map((group) => group.slug)).size !== motifGroups.length) {
  throw new Error("Повтор названия или адреса подборки");
}
for (const work of publicWorks) {
  if (!work.motifs.length || (work.motif && !work.motifs.includes(work.motif))) {
    throw new Error("Проверьте мотивы для " + work.id);
  }
}

// В браузер передаём только соседние ссылки выбранной работы.
export function workTrails(work: Work) {
  return (work.motifs ?? []).map((name) => {
    const { slug, works } = byName.get(name)!;
    const index = works.findIndex((entry) => entry.id === work.id);
    return {
      name, slug, position: index + 1, total: works.length,
      previous: works[index - 1]?.slug,
      next: works[index + 1]?.slug,
    };
  });
}
