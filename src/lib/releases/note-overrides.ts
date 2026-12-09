import type { Locale, Product } from "../site.ts";
import type { ProductRelease } from "./model.ts";

const translations = import.meta.glob<string>("../../content/release-notes/**/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
});

export function releaseNoteText(locale: Locale, product: Product, release: ProductRelease) {
  const translation = translations[`../../content/release-notes/${product}/${release.tag}/${locale}.md`]?.trim();
  return translation
    ? { markdown: translation, original: false }
    : { markdown: release.notes.trim(), original: true };
}
