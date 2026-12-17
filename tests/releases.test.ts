import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { syncReleases } from "../scripts/sync-releases.ts";
import { desktopManifest } from "../src/lib/releases/desktop-manifest.ts";
import { renderReleaseNotes } from "../src/lib/releases/markdown.ts";
import { normalizeReleases, releaseRepositories } from "../src/lib/releases/model.ts";
import type { Product } from "../src/lib/site.ts";

function githubRelease(product: Product, tag: string, prerelease: boolean, names: string[] = []) {
  const url = `https://github.com/${releaseRepositories[product]}/releases`;
  const encodedTag = encodeURIComponent(tag);
  return {
    tag_name: tag,
    prerelease,
    draft: false,
    html_url: `${url}/tag/${encodedTag}`,
    published_at: "2026-12-01T10:30:00Z",
    body: "## Changes\n\n- Updated timeline.",
    assets: names.map((name) => ({
      name,
      state: "uploaded",
      size: 12_500_000,
      browser_download_url: `${url}/download/${encodedTag}/${encodeURIComponent(name)}`,
    })),
  };
}

test("reads desktop channels from tags and orders release sequences numerically", () => {
  const stable = githubRelease("desktop", "rel/stable/0.12.0.1", false, [
    "AegiNext-0.12.0-osx-arm64.dmg",
    "AegiNext-0.12.0-win-x64-setup.exe",
  ]);
  const beta = githubRelease("desktop", "rel/beta/1.0.0.10", false, [
    "AegiNext-1.0.0-beta.10-win-x64-setup.exe",
  ]);
  const oldBeta = githubRelease("desktop", "rel/beta/1.0.0.9", true);
  const demo = githubRelease("desktop", "other/mcp-example", false);
  const draft = { ...githubRelease("desktop", "rel/stable/2.0.0.1", false), draft: true };

  const releases = normalizeReleases("desktop", [oldBeta, stable, beta, demo, draft]);

  assert.deepEqual(releases.map(({ channel, version }) => [channel, version]), [
    ["beta", "1.0.0-beta.10"],
    ["beta", "1.0.0-beta.9"],
    ["stable", "0.12.0"],
  ]);
  assert.equal(releases[0].assets["windows-x64"]?.url, beta.assets[0].browser_download_url);
  assert.equal(releases[0].assets["mac-arm64"], undefined);
  assert.equal(releases[2].assets["mac-arm64"]?.url, stable.assets[0].browser_download_url);
});

test("publishes the highest release of each desktop tag channel and preserves the original notes", () => {
  const generatedAt = new Date("2026-12-15T12:00:00Z");
  const stable = { ...githubRelease("desktop", "rel/stable/1.0.0.2", true), name: "   ", body: null };
  const beta = {
    ...githubRelease("desktop", "rel/beta/1.0.0.10", false),
    name: "1.0 Beta 10",
    body: "## 新增\r\n\r\n- **回放**\r\n",
  };
  const releases = normalizeReleases("desktop", [
    githubRelease("desktop", "rel/stable/1.0.0.1", false),
    githubRelease("desktop", "rel/beta/1.0.0.9", true),
    githubRelease("desktop", "rel/beta/1.0.0.65535", false),
    githubRelease("desktop", "other/mcp-example", false),
    { ...githubRelease("desktop", "rel/stable/2.0.0.0", false), draft: true },
    beta,
    stable,
  ]);
  assert.deepEqual(desktopManifest(releases, generatedAt), {
    schemaVersion: 1,
    generatedAt: "2026-12-15T12:00:00.000Z",
    stable: { tag: stable.tag_name, name: stable.tag_name, publishedAt: "2026-12-01T10:30:00.000Z", notes: "" },
    beta: { tag: beta.tag_name, name: beta.name, publishedAt: "2026-12-01T10:30:00.000Z", notes: beta.body },
  });
});

test("reflects edits and withdrawals and keeps missing channels explicitly null", () => {
  const previous = githubRelease("desktop", "rel/beta/1.0.0.0", false);
  const latest = githubRelease("desktop", "rel/beta/1.1.0.0", false);
  const edited = desktopManifest(normalizeReleases("desktop", [previous, { ...latest, body: "Revised" }]));
  assert.equal(edited.beta?.notes, "Revised");
  assert.equal(edited.stable, null);
  const withdrawn = desktopManifest(normalizeReleases("desktop", [previous, { ...latest, draft: true }]));
  assert.equal(withdrawn.beta?.name, previous.tag_name);
  assert.equal(desktopManifest([]).beta, null);
  assert.equal(desktopManifest([]).stable, null);
});

test("accepts older beta installers and rejects untrusted or unfinished assets", () => {
  const source = githubRelease("desktop", "rel/beta/0.10.0.2", true, [
    "AegiNext-0.10.0-win-x64-setup.exe",
    "AegiNext-0.10.0-osx-arm64.dmg",
    "AegiNext-0.10.0-osx-x64.dmg",
    "AegiNext-0.10.0-beta.2-osx-x64.dmg",
    "aegnc.exe",
  ]);
  source.assets[1].browser_download_url = "https://github.com.example.org/AegiNext-0.10.0-osx-arm64.dmg";
  source.assets[2].browser_download_url = "https://github.com/Yohuke-no-Symphony/Aegisub-NEXT-Mirror/releases/download/rel/beta/0.10.0.2/AegiNext-0.10.0-osx-x64.dmg";
  source.assets[3].state = "starter";

  const [release] = normalizeReleases("desktop", [source]);

  assert.deepEqual(Object.keys(release.assets), ["windows-x64"]);
  assert.equal(release.assets["windows-x64"]?.name, "AegiNext-0.10.0-win-x64-setup.exe");
});

test("supports an empty mobile feed and exposes only the official APK attachment", () => {
  assert.deepEqual(normalizeReleases("mobile", []), []);
  const source = githubRelease("mobile", "v0.1.0", false, ["AegiNextMobile.apk", "AegiNextMobile.ipa", "unverified.apk"]);
  const [release] = normalizeReleases("mobile", [source]);
  assert.equal(release.version, "0.1.0");
  assert.deepEqual(Object.keys(release.assets), ["android-arm64"]);
  assert.equal(release.assets["android-arm64"]?.url, source.assets[0].browser_download_url);
});

test("follows GitHub pagination and publishes an empty mobile feed alongside desktop data", async () => {
  const directory = await mkdtemp(join(tmpdir(), "aeginext-releases-"));
  const path = join(directory, "releases.json");
  try {
    const request: typeof fetch = async (input) => {
      const url = new URL(String(input));
      if (url.pathname.includes("Aegisub-NEXT-Mobile")) return Response.json([]);
      if (url.searchParams.get("page") === "2") {
        return Response.json([githubRelease("desktop", "rel/stable/0.11.0.1", false)]);
      }
      const next = new URL(url);
      next.searchParams.set("page", "2");
      return Response.json(
        [githubRelease("desktop", "rel/stable/0.12.0.1", false)],
        { headers: { Link: `<${next}>; rel="next"` } },
      );
    };
    const snapshot = await syncReleases(path, { fetch: request });

    assert.deepEqual(snapshot.products.desktop.map((release) => release.version), ["0.12.0", "0.11.0"]);
    assert.deepEqual(snapshot.products.mobile, []);
    assert.deepEqual(JSON.parse(await readFile(path, "utf8")), snapshot);
    assert.deepEqual(await readdir(directory), ["releases.json"]);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("preserves the previous snapshot when either feed fails or has invalid data", async () => {
  const directory = await mkdtemp(join(tmpdir(), "aeginext-releases-"));
  const path = join(directory, "releases.json");
  try {
    await writeFile(path, '{"lastGood":true}');
    for (const result of [
      new Response(null, { status: 503 }),
      Response.json([{}]),
    ]) {
      const request: typeof fetch = async (input) => String(input).includes("Aegisub-NEXT-Mobile") ? result : Response.json([]);
      await assert.rejects(syncReleases(path, { fetch: request }));
      assert.equal(await readFile(path, "utf8"), '{"lastGood":true}');
      assert.deepEqual(await readdir(directory), ["releases.json"]);
    }
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("renders GFM and resolves tagged links without rendering raw HTML or executable URLs", async () => {
  const tag = "rel/beta/1.0.0.4";
  const source = { tag, url: githubRelease("desktop", tag, false).html_url };
  const markdown = [
    "# Changes",
    "",
    "- [x] Fix the timeline",
    "",
    "| Track | Result |",
    "| --- | --- |",
    "| Captions | Imported |",
    "",
    "[Guide](./docs/quick-start.md#start) · [Other](#known-issues) · [Unsafe](javascript:alert(1))",
    "",
    "![Timeline](docs/timeline.png)",
    "",
    "<script>alert(1)</script>",
    "<img src=x onerror=alert(2)>",
    "",
    "Known issue[^issue]",
    "",
    "[^issue]: See the guide.",
  ].join("\n");
  const html = await renderReleaseNotes(markdown, source, "desktop");

  assert.match(html, /<h3>Changes<\/h3>/);
  assert.match(html, /<table>/);
  assert.match(html, /type="checkbox"/);
  assert.match(html, /github\.com\/Yohuke-no-Symphony\/Aegisub-NEXT\/blob\/rel%2Fbeta%2F1\.0\.0\.4\/docs\/quick-start\.md#start/);
  assert.match(html, /releases\/tag\/rel%2Fbeta%2F1\.0\.0\.4#known-issues/);
  assert.match(html, /github\.com\/Yohuke-no-Symphony\/Aegisub-NEXT\/raw\/refs\/tags\/rel\/beta\/1\.0\.0\.4\/docs\/timeline\.png/);
  assert.match(html, /loading="lazy"/);
  assert.match(html, /href="#release-desktop-rel-beta-1-0-0-4-fn-issue"/);
  assert.match(html, /id="release-desktop-rel-beta-1-0-0-4-fn-issue"/);
  assert.doesNotMatch(html, /<script|onerror|javascript:/i);
});
