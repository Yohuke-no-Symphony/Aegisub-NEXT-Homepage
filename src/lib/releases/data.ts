import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Product } from "../site.ts";
import type { ReleaseSnapshot } from "./model.ts";

const snapshotFile = resolve("src/data/generated/releases.json");

async function loadSnapshot(): Promise<ReleaseSnapshot> {
  try {
    const snapshot: ReleaseSnapshot = JSON.parse(await readFile(snapshotFile, "utf8"));
    if (snapshot.schemaVersion !== 1 || !Array.isArray(snapshot.products?.desktop) || !Array.isArray(snapshot.products?.mobile)) {
      throw new Error("Invalid release snapshot. Run npm run releases:sync.");
    }
    return snapshot;
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      if (process.env.REQUIRE_RELEASE_DATA === "1") {
        throw new Error("The release snapshot is missing. Run npm run releases:sync before building.", { cause: error });
      }
      return { schemaVersion: 1, products: { desktop: [], mobile: [] } };
    }
    throw error;
  }
}

export async function productReleases(product: Product) {
  return (await loadSnapshot()).products[product];
}
