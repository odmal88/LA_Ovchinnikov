export function motifUrl(slug: string) {
  return "/works/motifs/" + slug + "/";
}

export function artworkUrl(work: string, motif?: string) {
  return "/works/" + work + "/" + (motif ? "?motif=" + motif : "");
}

const plural = new Intl.PluralRules("ru");

function counted(n: number, forms: [string, string, string]) {
  const form = plural.select(n);
  return n + " " + forms[form === "one" ? 0 : form === "few" ? 1 : 2];
}

export const countWorks = (n: number) => counted(n, ["работа", "работы", "работ"]);
export const countMotifs = (n: number) => counted(n, ["мотив", "мотива", "мотивов"]);
