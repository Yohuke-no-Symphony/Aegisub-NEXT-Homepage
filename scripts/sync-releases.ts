import { randomUUID } from "node:crypto";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { Product } from "../src/lib/site.ts";
import { normalizeReleases, releaseRepositories, type ProductRelease, type ReleaseSnapshot } from "../src/lib/releases/model.ts";

interface SyncOptions {
  fetch?: typeof fetch;
  token?: string;
}

async function fetchReleases(product: Product, request: typeof fetch, token?: string): Promise<ProductRelease[]> {
  const path = `/repos/${releaseRepositories[product]}/releases`;
  const api = "https://api.github.com";
  const headers: Record<string, string> = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "AegiNext-Homepage",
    "X-GitHub-Api-Version": "2026-03-10",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const releases: unknown[] = [];
  const visited = new Set<string>();
  let page: URL | undefined = new URL(`${api}${path}?per_page=100`);
  while (page) {
    if (page.origin !== api || page.pathname !== path || page.username || page.password || visited.has(page.href)) {
      throw new Error(`Invalid GitHub release pagination for ${releaseRepositories[product]}`);
    }
    visited.add(page.href);
    const response: Response = await request(page, { headers, signal: AbortSignal.timeout(15_000), redirect: "error" });
    if (!response.ok) {
      throw new Error(`GitHub returned HTTP ${response.status} for ${releaseRepositories[product]} releases`);
    }
    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error(`GitHub returned an invalid release list for ${releaseRepositories[product]}`);
    }
    releases.push(...payload);
    const next: string | undefined = response.headers.get("link")?.match(/<([^>]+)>\s*;\s*rel="next"/)?.[1];
    page = next ? new URL(next, page) : undefined;
  }
  return normalizeReleases(product, releases);
}

export async function syncReleases(output: string, options: SyncOptions = {}): Promise<ReleaseSnapshot> {
  const request = options.fetch ?? fetch;
  const [desktop, mobile] = await Promise.all([
    fetchReleases("desktop", request, options.token),
    fetchReleases("mobile", request, options.token),
  ]);
  const snapshot: ReleaseSnapshot = { schemaVersion: 1, products: { desktop, mobile } };
  const temporaryFile = `${output}.${randomUUID()}.tmp`;
  await mkdir(dirname(output), { recursive: true });
  try {
    await writeFile(temporaryFile, `${JSON.stringify(snapshot, null, 2)}\n`, { flag: "wx" });
    await rename(temporaryFile, output);
  } finally {
    await rm(temporaryFile, { force: true });
  }
  return snapshot;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const output = fileURLToPath(new URL("../src/data/generated/releases.json", import.meta.url));
  try {
    const { products } = await syncReleases(output, { token: process.env.GITHUB_TOKEN });
    console.log(`Synced ${products.desktop.length} desktop and ${products.mobile.length} mobile GitHub releases.`);
  } catch (error) {
    console.error("Could not sync GitHub releases:", error);
    process.exitCode = 1;
  }
}
