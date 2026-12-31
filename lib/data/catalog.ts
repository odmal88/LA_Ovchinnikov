import { getPublicWorks } from "./works";
import { extraWorks } from "./works-extra";
import { archiveWorks } from "./works-archive";
import { motifWorks } from "./works-motifs";

export const publicMotifWorks = motifWorks.filter((work) => work.isPublic);
export const publicWorks = [
  ...getPublicWorks(),
  ...extraWorks.filter((work) => work.isPublic),
  ...archiveWorks.filter((work) => work.isPublic),
  ...publicMotifWorks,
];

export const motifs = Array.from(new Set(publicMotifWorks.map((work) => work.motif).filter(
  (motif): motif is string => Boolean(motif),
)));

export function motifAnchor(name: string) {
  return name.toLowerCase().replace(/ +/g, "-");
}
