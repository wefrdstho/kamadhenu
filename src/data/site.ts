// Public build-time settings only. Never put credentials or customer details here.
export const siteConfig = {
  // Verified international number, e.g. country code + number. Blank deliberately.
  whatsappNumber: "",
  // Configure the verified deployment origin before publishing.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
};

export function siteOrigin(): string | undefined {
  if (!siteConfig.siteUrl) return undefined;
  const url = new URL(siteConfig.siteUrl);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a plain http(s) origin.");
  }
  return url.origin;
}

// Real local preview address, not an invented production domain.
export const metadataOrigin = siteOrigin() ?? "http://localhost:3000";
