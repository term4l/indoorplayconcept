import { persons as plPersons } from "@/data/pages";
import type { Lang } from "@/lib/locale";

/**
 * Węzły Person (autor „admin”) dla innych języków – w oryginale Yoast różnią się tylko prefiksem języka
 * w @id/url (…/en/#/schema/person/…, …/en/author/admin/) i polem inLanguage.
 */
export function personsFor(lang: Lang, inLanguage: string): Record<string, object> {
  if (lang === "pl") return plPersons;
  const out: Record<string, object> = {};
  for (const [id, node] of Object.entries(plPersons)) {
    const json = JSON.stringify(node).replaceAll("indoorplayconcept.com/pl/", `indoorplayconcept.com/${lang}/`).replaceAll('"pl-PL"', JSON.stringify(inLanguage));
    out[id.replace("indoorplayconcept.com/pl/", `indoorplayconcept.com/${lang}/`)] = JSON.parse(json);
  }
  return out;
}
