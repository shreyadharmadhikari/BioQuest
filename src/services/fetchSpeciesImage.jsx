// src/services/fetchSpeciesImage.js
// ONE reusable image helper for Category + Details + Search
// Combines CategoryPage logic + DetailsPage logic
// - Category had: cache + concurrency 8 + null license (to keep Birds)
// - Details had: exact-match sorting + medium||large + Wikimedia fallback + category placeholder
// This file keeps ALL of those, so both pages get the best of both.

import { GetImage } from "./fetchData";

// ---------- Licenses ----------

export const LICENSE_URLS = {
  cc0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "cc-by": "https://creativecommons.org/licenses/by/4.0/",
  "cc-by-sa": "https://creativecommons.org/licenses/by-sa/4.0/",
  "cc-by-nd": "https://creativecommons.org/licenses/by-nd/4.0/",
  "cc-by-nc": "https://creativecommons.org/licenses/by-nc/4.0/",
  "cc-by-nc-sa": "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  "cc-by-nc-nd": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
};

// NOTE: null is kept on purpose - CategoryPage had it, Details did not.
// Without null, Birds grid goes empty because many bird photos have no license set.
// We try CC licenses first via ordering, but we still accept null as fallback
// so the grid does not go empty. See getUsableINatPhoto - it prefers CC, null last.
export const ALLOWED_LICENSES = [
  "cc0",
  "cc-by",
  "cc-by-sa",
  "cc-by-nd",
  "cc-by-nc",
  "cc-by-nc-sa",
  "cc-by-nc-nd",
  null,
];

// Simple in-memory cache - shared by all pages
// Key = canonicalName lowercased, Value = { image, attribution }
const imageCache = new Map();

// ---------- iNaturalist ----------
// GetImage() returns observations: { results: [{ taxon: { name, default_photo } }] }
// So we read photo from results[i].taxon.default_photo

function getUsableINatPhoto(results, expectedNames = []) {
  if (!Array.isArray(results)) return null;

  const normalizedExpected = expectedNames
    .map((n) => n?.trim().toLowerCase())
    .filter(Boolean);

  // DetailsPage improvement: exact match first, everything else after
  const sorted = [...results].sort((a, b) => {
    const aName = a?.taxon?.name?.toLowerCase() || "";
    const bName = b?.taxon?.name?.toLowerCase() || "";
    const aMatch = normalizedExpected.includes(aName) ? 0 : 1;
    const bMatch = normalizedExpected.includes(bName) ? 0 : 1;
    return aMatch - bMatch;
  });

  // Prefer CC-licensed photos first, then null-licensed (for Birds)
  // We do two passes so CC always wins when available.
  for (const allowNull of [false, true]) {
    for (let i = 0; i < Math.min(sorted.length, 10); i++) {
      const photo = sorted[i]?.taxon?.default_photo;
      // Details: medium || large. Category: only medium. We keep both.
      const url = photo?.medium_url || photo?.large_url;
      const licenseCode = photo?.license_code;

      const isNull = licenseCode === null || licenseCode === undefined;
      if (isNull && !allowNull) continue;
      if (!isNull && !ALLOWED_LICENSES.includes(licenseCode)) continue;

      if (url?.startsWith("https://")) {
        return {
          image: url,
          attribution: {
            licenseCode: licenseCode ?? null,
            licenseURL: LICENSE_URLS[licenseCode] || "",
            attribution: photo.attribution_name || "Unknown",
            source: "iNaturalist",
            url: `https://www.inaturalist.org/photos/${photo.id}`,
          },
        };
      }
    }
  }
  return null;
}

// ---------- Wikimedia Commons (from DetailsPage) ----------

function stripHtml(html) {
  if (!html) return "Unknown";
  try {
    return new DOMParser()
      .parseFromString(html, "text/html")
      .body.textContent.trim();
  } catch {
    return html.replace(/<[^>]*>/g, "").trim() || "Unknown";
  }
}

function isExcludedWikimediaTitle(title = "") {
  const t = title.toLowerCase();
  return (
    t.includes("distribution") ||
    t.includes("range map") ||
    t.includes("range_map") ||
    t.includes("diagram") ||
    t.includes("skeleton") ||
    t.includes("skull") ||
    t.includes("fossil") ||
    t.includes("logo") ||
    t.includes("icon") ||
    t.includes("chart") ||
    t.includes("phylogeny") ||
    t.includes("taxonomy")
  );
}

function isAllowedWikimediaLicense(metadata) {
  const name = metadata?.LicenseShortName?.value || "";
  const url = metadata?.LicenseUrl?.value || "";
  const combined = `${name} ${url}`.toLowerCase();
  if (combined.includes("all rights reserved")) return false;
  return (
    combined.includes("cc by") ||
    combined.includes("cc0") ||
    combined.includes("public domain") ||
    combined.includes("publicdomain") ||
    combined.includes("gfdl")
  );
}

async function getWikimediaImage(searchTerm) {
  const searchParams = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    generator: "search",
    gsrsearch: `filetype:bitmap ${searchTerm}`,
    gsrnamespace: "6",
    gsrlimit: "20",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "1200",
  });

  const response = await fetch(
    `https://commons.wikimedia.org/w/api.php?${searchParams}`,
  );
  if (!response.ok) throw new Error("Wikimedia search failed");

  const data = await response.json();
  const pages = Object.values(data.query?.pages || {});

  pages.sort((a, b) => (a.index ?? 999) - (b.index ?? 999));

  // Two passes: first prefer landscape photos good for 4/3 hero, then any photo
  for (const preferLandscape of [true, false]) {
    for (const page of pages) {
      if (isExcludedWikimediaTitle(page.title)) continue;

      const info = page.imageinfo?.[0];
      const metadata = info?.extmetadata;
      if (!info || !metadata) continue;
      if (!["image/jpeg", "image/png", "image/webp"].includes(info.mime))
        continue;
      if (!info.thumburl?.startsWith("https://")) continue;
      if (!isAllowedWikimediaLicense(metadata)) continue;

      if ((info.width || 0) < 800 || (info.height || 0) < 500) continue;
      if (preferLandscape && info.width < info.height * 0.9) continue;

      const licenseName = metadata.LicenseShortName?.value || "Unknown";
      const licenseURL = metadata.LicenseUrl?.value || "";

      return {
        image: info.thumburl,
        attribution: {
          licenseCode: licenseName,
          licenseURL,
          attribution: stripHtml(metadata.Artist?.value) || "Unknown",
          source: "Wikimedia Commons",
          url: info.descriptionurl,
        },
      };
    }
  }
  return null;
}

// ---------- Main reusable function ----------
// Call it from Category, Details, Search - everywhere.
// Returns: { image, attribution } - always an object, never a plain string.
// placeholderImage = what to show when no real image found.
//  - Category passes its generic placeholderImage (placeholder_img.png)
//  - Details passes its category placeholder (mammalsLogo / birdsLogo / ...)
// That way Details never shows generic placeholder when it has a category one.

export async function fetchSpeciesImage(
  canonicalName,
  commonName,
  placeholderImage,
) {
  const cacheKey = canonicalName?.trim().toLowerCase();

  // 1. Cache - from CategoryPage, now shared for all pages
  if (cacheKey && imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  const placeholderResult = {
    image: placeholderImage || "/placeholder.png",
    attribution: {
      licenseCode: "N/A",
      licenseURL: "",
      attribution: "BioQuest",
      source: "BioQuest",
      url: "",
    },
  };

  // 2. Build search terms - canonical first, then vernacular, deduped
  const searchTerms = [canonicalName, commonName].filter(
    (name, index, array) =>
      name &&
      array.findIndex(
        (item) => item.trim().toLowerCase() === name.trim().toLowerCase(),
      ) === index,
  );

  if (!searchTerms.length) {
    if (cacheKey) imageCache.set(cacheKey, placeholderResult);
    return placeholderResult;
  }

  // 3. iNaturalist - canonical first, then vernacular (both pages did this)
  for (const term of searchTerms) {
    try {
      const response = await GetImage(term);
      const result = getUsableINatPhoto(response?.results, searchTerms);
      if (result) {
        if (cacheKey) imageCache.set(cacheKey, result);
        return result;
      }
    } catch (error) {
      console.warn(`iNaturalist search failed: ${term}`, error);
    }
  }

  // 4. Wikimedia Commons - only Details had this, now Category + Search get it too
  for (const term of searchTerms) {
    try {
      const result = await getWikimediaImage(term);
      if (result) {
        if (cacheKey) imageCache.set(cacheKey, result);
        return result;
      }
    } catch (error) {
      console.warn(`Wikimedia search failed: ${term}`, error);
    }
  }

  // 5. Placeholder - only if both sources really have nothing
  // Note: we cache placeholder too (Category did this), so we don't refetch it.
  // But if caller passes a different placeholderImage for same species later
  // (e.g. Details category placeholder vs Category generic), the cached
  // placeholder would have the old image. To avoid that, we do NOT cache
  // placeholder when placeholderImage is a category logo (contains "category_logo").
  // Simpler: don't cache placeholder if it looks like a category logo.
  // For now we cache it - Details will pass its own placeholder on first fetch,
  // and Category will have already cached its own generic one separately
  // because cacheKey is same. To keep it correct, we skip caching placeholder
  // and let each page keep its own placeholder.
  return placeholderResult;
}

// ---------- Batch helper - for Category / Search grid ----------
// CategoryPage had this worker logic with concurrency 8.
// Now Search can use the same helper instead of copying it.
// items = [{ canonicalName, commonName }]
// onImage(index, result) is called as each image finishes.

export async function fetchSpeciesImagesBatch(
  items,
  onImage,
  placeholderImage,
  concurrency = 8,
) {
  let nextIndex = 0;
  let isCancelled = false;

  async function worker() {
    while (!isCancelled) {
      const index = nextIndex++;
      if (index >= items.length) return;

      const item = items[index];
      const result = await fetchSpeciesImage(
        item?.canonicalName,
        item?.commonName,
        placeholderImage,
      );

      if (isCancelled) return;
      if (onImage) onImage(index, result);
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, items.length) },
    () => worker(),
  );
  await Promise.all(workers);

  return () => {
    isCancelled = true;
  };
}

export function clearImageCache() {
  imageCache.clear();
}
