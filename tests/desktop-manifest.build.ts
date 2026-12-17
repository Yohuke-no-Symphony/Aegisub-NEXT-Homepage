import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { releaseChannels, type ReleaseSnapshot } from "../src/lib/releases/model.ts";

test("the built desktop manifest matches the latest releases from the synchronized snapshot", async () => {
  const snapshot: ReleaseSnapshot = JSON.parse(await readFile("src/data/generated/releases.json", "utf8"));
  const contents = await readFile("dist/updates/desktop.json");
  assert.ok(contents.byteLength <= 1024 * 1024, "Desktop clients accept at most 1 MiB");
  const manifest = JSON.parse(contents.toString("utf8"));
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.generatedAt, new Date(manifest.generatedAt).toISOString());
  for (const channel of releaseChannels) {
    const [latest] = snapshot.products.desktop
      .filter((entry) => entry.tag.startsWith(`rel/${channel}/`))
      .sort((a, b) => b.tag.localeCompare(a.tag, "en", { numeric: true }));
    assert.deepEqual(manifest[channel], latest ? {
      tag: latest.tag,
      name: latest.name?.trim() ? latest.name : latest.tag,
      publishedAt: latest.publishedAt,
      notes: latest.notes,
    } : null);
  }
});
