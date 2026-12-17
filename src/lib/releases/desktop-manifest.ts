import type { ProductRelease, ReleaseChannel } from "./model.ts";

export function desktopManifest(releases: readonly ProductRelease[], generatedAt = new Date()) {
  function latest(channel: ReleaseChannel) {
    const release = releases.find((entry) => entry.channel === channel);
    if (!release) return null;
    return {
      tag: release.tag,
      name: release.name ?? release.tag,
      publishedAt: release.publishedAt,
      notes: release.notes,
    };
  }

  return {
    schemaVersion: 1,
    generatedAt: generatedAt.toISOString(),
    stable: latest("stable"),
    beta: latest("beta"),
  };
}
