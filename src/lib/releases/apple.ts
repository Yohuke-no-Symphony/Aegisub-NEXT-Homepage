interface AppleDownload {
  service: "app-store" | "testflight";
  url: string;
}

// Set a public App Store or TestFlight link here when it is available.
const settings: { appleDownload: AppleDownload | null } = {
  appleDownload: null,
};

export function getAppleDownload(): AppleDownload | null {
  const download = settings.appleDownload;
  if (!download) return null;
  const url = new URL(download.url);
  const publicListing = url.origin === "https://apps.apple.com" && /\/app\/(?:[^/]+\/)?id\d+\/?$/.test(url.pathname);
  const publicInvitation = url.origin === "https://testflight.apple.com" && /^\/join\/[A-Za-z\d]+\/?$/.test(url.pathname);
  if (url.username || url.password
    || (download.service === "app-store" ? !publicListing : !publicInvitation)) {
    throw new Error("Configure a public App Store listing or TestFlight invitation.");
  }
  return download;
}
