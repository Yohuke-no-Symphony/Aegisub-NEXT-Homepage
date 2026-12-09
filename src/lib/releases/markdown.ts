import type { Root } from "hast";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import type { Product } from "../site.ts";
import { releaseRepositories, type ProductRelease } from "./model.ts";

type NoteSource = Pick<ProductRelease, "tag" | "url">;

const markdownSchema = {
  ...defaultSchema,
  // Raw HTML is disabled. The only generated identifiers are namespaced footnotes.
  clobberPrefix: "",
  attributes: {
    ...defaultSchema.attributes,
    img: [...(defaultSchema.attributes?.img ?? []), ["loading", "lazy"]],
  },
} satisfies typeof defaultSchema;

function resolveNoteLink(value: string, source: NoteSource, product: Product, image: boolean): string | undefined {
  const absolute = /^(?:[a-z][a-z\d+.-]*:|[/#])/i.test(value);
  const repository = releaseRepositories[product];
  const tag = encodeURIComponent(source.tag);
  const fileBase = image
    ? `https://github.com/${repository}/raw/refs/tags/${source.tag}/`
    : `https://github.com/${repository}/blob/${tag}/`;

  try {
    const target = new URL(value, absolute ? source.url : fileBase);
    if (!absolute && !target.href.startsWith(fileBase)) return;
    if (target.username || target.password) return;
    if (target.protocol === "https:" || (!image && (target.protocol === "http:" || target.protocol === "mailto:"))) {
      return target.href;
    }
  } catch {
    return;
  }
}

function releaseLinks(source: NoteSource, product: Product, footnoteLabel: string) {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      if (/^h[1-6]$/.test(node.tagName)) {
        node.tagName = `h${Math.min(6, Number(node.tagName[1]) + 2)}`;
      }
      if (node.properties.id === "footnote-label") {
        node.properties.id = footnoteLabel;
      }

      if (node.tagName === "img") {
        if (typeof node.properties.src === "string") {
          const src = resolveNoteLink(node.properties.src, source, product, true);
          if (src) {
            node.properties.src = src;
            node.properties.loading = "lazy";
          } else {
            delete node.properties.src;
          }
        }
      }

      if (node.tagName === "a" && typeof node.properties.href === "string") {
        if ("dataFootnoteRef" in node.properties) {
          node.properties.ariaDescribedBy = [footnoteLabel];
        } else if (!("dataFootnoteBackref" in node.properties)) {
          const href = resolveNoteLink(node.properties.href, source, product, false);
          if (href) {
            node.properties.href = href;
          } else {
            delete node.properties.href;
          }
        }
      }
    });
  };
}

export async function renderReleaseNotes(markdown: string, source: NoteSource, product: Product): Promise<string> {
  const footnotePrefix = `release-${product}-${source.tag.replaceAll(/[^a-z\d]/gi, "-")}-`;
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { clobberPrefix: footnotePrefix })
    .use(releaseLinks, source, product, `${footnotePrefix}footnotes`)
    .use(rehypeSanitize, markdownSchema)
    .use(rehypeStringify)
    .process(markdown);
  return String(result);
}
