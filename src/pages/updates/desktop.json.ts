import type { APIRoute } from "astro";
import { productReleases } from "../../lib/releases/data.ts";
import { desktopManifest } from "../../lib/releases/desktop-manifest.ts";

export const GET: APIRoute = async () => Response.json(desktopManifest(await productReleases("desktop")));
