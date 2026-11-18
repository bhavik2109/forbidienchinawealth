// Single source of truth for site-wide constants.
export const SITE_URL = "https://forbidienchinawealth.com"; // affiliate publisher domain (owner-confirmed)
export const SITE_NAME = "ForbidienChinaWealth.com";
export const BRAND = "ForbidienChinaWealth";

// Exact affiliate link supplied by the owner. Do not edit or "clean up".
export const AFFILIATE_URL =
  "https://forbiddenchinawealth.com?&shield=bd08d2jcedctnbc40qe0r2py1i&tid=org";

// Official product site (different domain from SITE_URL on purpose).
export const OFFICIAL_SITE = "https://forbiddenchinawealth.com/";

export const VERIFIED_ON = "2026-11-18"; // date seller-page facts were last checked
export const PUBLISHED_ON = "2026-11-18";

// PLACEHOLDERS: real publisher details must be supplied by the owner before publication.
// scripts/verify.mjs reports every place these are used.
export const PUBLISHER = {
  name: "[PLACEHOLDER: publisher name]",
  contactEmail: "[PLACEHOLDER: contact email]",
  location: "[PLACEHOLDER: publisher location]",
};
export const HAS_REAL_PUBLISHER = false;

export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "";
