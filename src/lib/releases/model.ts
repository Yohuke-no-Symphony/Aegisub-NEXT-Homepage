import type { Product } from "../site.ts";

export const releaseRepositories = {
  desktop: "Yohuke-no-Symphony/Aegisub-NEXT",
  mobile: "Yohuke-no-Symphony/Aegisub-NEXT-Mobile",
} satisfies Record<Product, string>;

export const releaseChannels = ["stable", "beta"] as const;
export type ReleaseChannel = (typeof releaseChannels)[number];

export type AssetPlatform = "windows-x64" | "mac-arm64" | "mac-x64" | "android-arm64";

export interface ReleaseAsset {
  name: string;
  url: string;
  size: number;
}

export interface ProductRelease {
  tag: string;
  name?: string;
  version: string;
  channel: ReleaseChannel;
  url: string;
  publishedAt: string;
  notes: string;
  assets: Partial<Record<AssetPlatform, ReleaseAsset>>;
}

export interface ReleaseSnapshot {
  schemaVersion: 1;
  products: Record<Product, ProductRelease[]>;
}

interface ReleaseIdentity {
  channel: ReleaseChannel;
  version: string;
  order: number[];
}

const desktopTag = /^rel\/(stable|beta)\/((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))\.(0|[1-9]\d*)$/;
const mobileTag = /^v?((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))(?:-(alpha|beta|rc)(?:\.(0|[1-9]\d*))?)?$/;

export function githubReleasesUrl(product: Product): string {
  return `https://github.com/${releaseRepositories[product]}/releases`;
}

function releaseIdentity(tag: string, product: Product, prerelease: boolean): ReleaseIdentity | undefined {
  const desktopVersion = desktopTag.exec(tag);
  if (desktopVersion) {
    const [, channel, version, sequence] = desktopVersion;
    const order = [...version.split(".").map(Number), Number(sequence)];
    if (order.some((part) => part > 65_534)) return;
    return {
      channel: channel === "beta" ? "beta" : "stable",
      version: channel === "beta" ? `${version}-beta.${sequence}` : version,
      order,
    };
  }

  if (product === "mobile") {
    const version = mobileTag.exec(tag);
    if (!version) return;
    const [, base, suffix, sequence = "0"] = version;
    const order = [...base.split(".").map(Number), Number(sequence)];
    if (!order.every(Number.isSafeInteger)) return;
    return {
      channel: prerelease || suffix ? "beta" : "stable",
      version: tag.replace(/^v/, ""),
      order,
    };
  }
}

function assetPlatform(product: Product, identity: ReleaseIdentity, name: string): AssetPlatform | undefined {
  if (product === "mobile") {
    return name === "AegiNextMobile.apk" ? "android-arm64" : undefined;
  }

  // Older beta releases use the base version in the installer name.
  const baseVersion = identity.order.slice(0, 3).join(".");
  for (const version of new Set([identity.version, baseVersion])) {
    const prefix = `AegiNext-${version}`;
    if (name === `${prefix}-win-x64-setup.exe`) return "windows-x64";
    if (name === `${prefix}-osx-arm64.dmg`) return "mac-arm64";
    if (name === `${prefix}-osx-x64.dmg`) return "mac-x64";
  }
}

function githubPathMatches(value: unknown, path: string): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.origin === "https://github.com"
      && !url.username && !url.password && !url.search && !url.hash
      && decodeURIComponent(url.pathname) === path;
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readAssets(
  product: Product,
  identity: ReleaseIdentity,
  tag: string,
  assets: unknown[],
): ProductRelease["assets"] {
  const downloads: ProductRelease["assets"] = {};
  for (const asset of assets) {
    if (!isRecord(asset) || typeof asset.name !== "string") {
      throw new Error(`Malformed asset in ${releaseRepositories[product]} release ${tag}`);
    }
    const platform = assetPlatform(product, identity, asset.name);
    if (!platform || asset.state !== "uploaded") continue;

    const path = `/${releaseRepositories[product]}/releases/download/${tag}/${asset.name}`;
    if (!githubPathMatches(asset.browser_download_url, path)
      || typeof asset.size !== "number" || !Number.isSafeInteger(asset.size) || asset.size <= 0) continue;

    if (!downloads[platform] || asset.name.startsWith(`AegiNext-${identity.version}-`)) {
      downloads[platform] = { name: asset.name, url: asset.browser_download_url, size: asset.size };
    }
  }
  return downloads;
}

export function normalizeReleases(product: Product, releases: unknown[]): ProductRelease[] {
  const repository = releaseRepositories[product];
  const parsed: { release: ProductRelease; order: number[] }[] = [];
  for (const entry of releases) {
    if (!isRecord(entry) || typeof entry.tag_name !== "string"
      || typeof entry.draft !== "boolean" || typeof entry.prerelease !== "boolean") {
      throw new Error(`Malformed release in ${repository}`);
    }
    if (entry.draft) continue;
    const tag = entry.tag_name;
    const identity = releaseIdentity(tag, product, entry.prerelease);
    if (!identity) continue;

    if (!githubPathMatches(entry.html_url, `/${repository}/releases/tag/${tag}`)
      || typeof entry.published_at !== "string" || !Number.isFinite(Date.parse(entry.published_at))
      || (typeof entry.name !== "string" && entry.name != null)
      || (typeof entry.body !== "string" && entry.body != null) || !Array.isArray(entry.assets)) {
      throw new Error(`Malformed data for ${repository} release ${tag}`);
    }

    parsed.push({
      order: identity.order,
      release: {
        tag,
        name: entry.name?.trim() ? entry.name : tag,
        version: identity.version,
        channel: identity.channel,
        url: entry.html_url,
        publishedAt: new Date(entry.published_at).toISOString(),
        notes: entry.body ?? "",
        assets: readAssets(product, identity, tag, entry.assets),
      },
    });
  }

  return parsed.sort((left, right) => {
    const component = left.order.findIndex((value, index) => value !== right.order[index]);
    return component >= 0
      ? right.order[component] - left.order[component]
      : right.release.publishedAt.localeCompare(left.release.publishedAt);
  }).map(({ release }) => release);
}
