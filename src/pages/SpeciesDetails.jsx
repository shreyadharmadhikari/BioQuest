import { useParams, useLocation } from "react-router-dom";
import {
  FetchSpeciesByKey,
  GetImage,
  GetSpeciesProfiles,
  GetIUCNRedListCategory,
  GetSpeciesSummaryWikipedia,
  GetEOLSpeciesDescription,
  FetchWikidataAttributes,
  FetchOccurenceInCoutries,
  FetchTaxonInformation,
} from "../services/fetchData";
import { useEffect, useState } from "react";

import SpeciesOccurrenceMap from "./OccurenceMap";

import mammalsLogo from "../assets/mammals_category_logo.png";
import birdsLogo from "../assets/birds_category_logo.png";
import reptilesLogo from "../assets/reptiles_category_logo.png";
import plantaeLogo from "../assets/plantae_category_logo.png";
import insectsLogo from "../assets/insects_category_logo.png";
import amphibiansLogo from "../assets/amphibians_category_logo.png";
import aquaticLogo from "../assets/aquatic_category_logo.png";

import { featuredSpecies } from "../assets/species_curated_list";

const LICENSE_URLS = {
  cc0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "cc-by": "https://creativecommons.org/licenses/by/4.0/",
  "cc-by-sa": "https://creativecommons.org/licenses/by-sa/4.0/",
  "cc-by-nd": "https://creativecommons.org/licenses/by-nd/4.0/",
  "cc-by-nc": "https://creativecommons.org/licenses/by-nc/4.0/",
  "cc-by-nc-sa": "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  "cc-by-nc-nd": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
};

const ALLOWED_LICENSES = [
  "cc0",
  "cc-by",
  "cc-by-sa",
  "cc-by-nd",
  "cc-by-nc",
  "cc-by-nc-sa",
  "cc-by-nc-nd",
];

const GBIF_HIGHER_TAXON_KEYS = {
  mammals: [
    731, 732, 795, 798, 1459, 785, 733, 799, 802, 735, 1494, 796, 784, 804,
    1453, 828, 1452, 736, 783, 784,
  ],
  amphibians: [
    6735, 3100, 6746, 6727, 6748, 6733, 6732, 6739, 6728, 3103, 6745, 5950,
    3093, 3101, 3079, 4287335, 3077, 6743, 3083, 3102,
  ],
  reptiles: [
    9115, 6172, 5666, 4819481, 9199, 8345926, 9455, 5024, 5201, 7923261, 5021,
    5789478, 9453, 5682, 5019, 5016, 6935, 5023, 793, 704,
  ],
  plantsAndTrees: [
    414, 1169, 1370, 408, 1369, 412, 1414, 690, 1353, 422, 392, 691, 933, 941,
    1176, 1351, 399, 1354, 552, 640,
  ],
  insectsAndInvertebrates: [
    1470, 797, 1457, 811, 809, 1496, 1458, 1003, 637, 542, 1456, 643, 800, 789,
    907, 1501, 1460, 788, 872, 714,
  ],
  birds: [
    729, 1448, 724, 1445, 7192402, 1446, 723, 7191147, 1450, 1493, 1108, 1447,
    1492, 7192755, 8510645, 7190953, 716, 7191407, 1449, 7192775,
  ],
  aquatic: [
    587, 590, 496, 772, 495, 8535, 588, 1067, 538, 549, 773, 498, 887, 8214029,
    637, 1231, 54, 459, 8403901, 714,
  ],
};

export default function SpeciesDetails({ setJournalList }) {
  const { key } = useParams();

  const location = useLocation();
  const { image, attribution } = location.state || {};
  const [species, setSpecies] = useState(null);
  const [error, setError] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [speciesProfiles, setSpeciesProfiles] = useState(null);
  const [iucnCategory, setIucnCategory] = useState("");
  const [briefSummary, setBriefSummary] = useState(null);
  const [speciesAttributes, setSpeciesAttributes] = useState([]);
  const [countriesList, setCountriesList] = useState([]);
  const [speciesInfo, setSpeciesInfo] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [toastMsg, setToastMsg] = useState("");
  const [showToast, setShowToast] = useState(false);

  console.log(showToast);

  const keyClassNames = Object.keys(GBIF_HIGHER_TAXON_KEYS);
  let featuredSpec = {};
  if (species) {
    featuredSpec = featuredSpecies.find(
      (obj) =>
        obj.scientificName.toLowerCase() ===
        species.canonicalName.toLowerCase(),
    );
  }
  let parasArray = [];
  if (briefSummary?.key && briefSummary?.summaryDesc !== "") {
    if (briefSummary.key !== "-100" && briefSummary.key === "no-key")
      parasArray.push(briefSummary.summaryDesc);
    else parasArray.push(...briefSummary.summaryDesc.split("\n"));
  }
  const speciesTaxonKeys = [
    species?.familyKey,
    species?.orderKey,
    species?.classKey,
    species?.phylumKey,
    species?.kingdomKey,
  ].filter((k) => k != null);
  const speciesCategory = speciesTaxonKeys
    .map((taxonKey) =>
      keyClassNames.find((category) =>
        GBIF_HIGHER_TAXON_KEYS[category].includes(taxonKey),
      ),
    )
    .find(Boolean);
  let placeholder_img;
  switch (speciesCategory) {
    case "mammals":
      placeholder_img = mammalsLogo;
      break;
    case "amphibians":
      placeholder_img = amphibiansLogo;
      break;
    case "reptiles":
      placeholder_img = reptilesLogo;
      break;
    case "plantsAndTrees":
      placeholder_img = plantaeLogo;
      break;
    case "insectsAndInvertebrates":
      placeholder_img = insectsLogo;
      break;
    case "birds":
      placeholder_img = birdsLogo;
      break;
    case "aquatic":
      placeholder_img = aquaticLogo;
      break;
    default:
      placeholder_img = null;
  }

  useEffect(() => {
    let isMounted = true;
    let controller = new AbortController();
    async function fetchSpeciesInfoByKey() {
      try {
        setError(null);
        setSpecies(null);
        setImageData(null);
        setBriefSummary(null);
        const speciesFound = await FetchSpeciesByKey(key, {
          signal: controller.signal,
        });
        if (!speciesFound?.canonicalName)
          throw new Error("Species data could not be found.");
        let introSummary;
        if (isMounted) {
          setSpecies(speciesFound);
          try {
            const commonName = speciesFound.vernacularName;
            const canonicalName = speciesFound.canonicalName;
            try {
              introSummary = await GetSpeciesSummaryWikipedia(commonName, {
                signal: controller.signal,
              });
            } catch (err) {}
            if (introSummary && isMounted) setBriefSummary(introSummary);
            else {
              try {
                introSummary = await GetSpeciesSummaryWikipedia(canonicalName, {
                  signal: controller.signal,
                });
              } catch (err) {}
              if (introSummary && isMounted) setBriefSummary(introSummary);
              else {
                try {
                  introSummary = await GetEOLSpeciesDescription(canonicalName, {
                    signal: controller.signal,
                  });
                } catch (e) {}
                if (introSummary && isMounted) setBriefSummary(introSummary);
              }
            }
          } catch (err) {}
          try {
            const speciesAttributesArr = await FetchWikidataAttributes(
              speciesFound.canonicalName,
              speciesFound.vernacularName,
            );
            setSpeciesAttributes(speciesAttributesArr);
          } catch (e) {}
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      }
    }
    fetchSpeciesInfoByKey();
    return () => {
      controller.abort();
      isMounted = false;
    };
  }, [key]);

  useEffect(() => {
    if (!species) return;
    let isMounted = true;

    const hasNavigationData =
      typeof image === "string" &&
      image !== "placeholder" &&
      attribution !== null &&
      typeof attribution === "object";

    if (hasNavigationData) {
      setImageData({ image, attribution });
      return;
    }

    setImageData(null);

    // FIX 1: Prefer exact taxon match, fallback to any. Try medium_url then large_url.
    function getUsableINatPhoto(results, expectedNames) {
      if (!Array.isArray(results)) return null;

      const normalizedExpected = expectedNames
        .map((n) => n?.trim().toLowerCase())
        .filter(Boolean);

      // Exact match first, everything else after
      const sorted = [...results].sort((a, b) => {
        const aName = a?.taxon?.name?.toLowerCase() || "";
        const bName = b?.taxon?.name?.toLowerCase() || "";
        const aMatch = normalizedExpected.includes(aName) ? 0 : 1;
        const bMatch = normalizedExpected.includes(bName) ? 0 : 1;
        return aMatch - bMatch;
      });

      for (let i = 0; i < Math.min(sorted.length, 10); i++) {
        const photo = sorted[i]?.taxon?.default_photo;
        const url = photo?.medium_url || photo?.large_url;
        const licenseCode = photo?.license_code;

        if (
          url?.startsWith("https://") &&
          ALLOWED_LICENSES.includes(licenseCode)
        ) {
          return {
            image: url,
            attribution: {
              licenseCode,
              licenseURL: LICENSE_URLS[licenseCode] || "",
              attribution: photo.attribution_name || "Unknown",
              source: "iNaturalist",
              url: `https://www.inaturalist.org/photos/${photo.id}`,
            },
          };
        }
      }
      return null;
    }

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
      // Allow CC BY, CC BY-SA, CC0, Public Domain, GFDL. Block All Rights Reserved.
      if (combined.includes("all rights reserved")) return false;
      return (
        combined.includes("cc by") ||
        combined.includes("cc0") ||
        combined.includes("public domain") ||
        combined.includes("publicdomain") ||
        combined.includes("gfdl")
      );
    }

    // FIX 2 + 3: Use generator=search (keeps relevance order), filter to real photos only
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

      // Generator search gives us `index` = relevance. Sort by it.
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

          // Skip tiny images
          if ((info.width || 0) < 800 || (info.height || 0) < 500) continue;
          // Hero is 4/3, so very tall portraits will be cropped too much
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

    async function fetchSpeciesImage() {
      const searchTerms = [
        species.canonicalName,
        species.vernacularName,
      ].filter(
        (name, index, array) =>
          name &&
          array.findIndex(
            (item) => item.trim().toLowerCase() === name.trim().toLowerCase(),
          ) === index,
      );

      // 1. iNaturalist — canonical first, then vernacular
      for (const term of searchTerms) {
        try {
          const response = await GetImage(term);
          const result = getUsableINatPhoto(response?.results, searchTerms);
          if (result) {
            if (isMounted) setImageData(result);
            return;
          }
        } catch (e) {
          // keep going to next term / fallback
        }
      }

      // 2. Wikimedia Commons — canonical first, then vernacular
      // Canonical is much safer here: "Panthera tigris" vs "Tiger"
      for (const term of searchTerms) {
        try {
          const result = await getWikimediaImage(term);
          if (result) {
            if (isMounted) setImageData(result);
            return;
          }
        } catch (e) {
          // keep going to next term / placeholder
        }
      }

      // 3. Placeholder — only if both sources really have nothing
      if (isMounted)
        setImageData({
          image: placeholder_img,
          attribution: {
            licenseCode: "N/A",
            licenseURL: "",
            attribution: "BioQuest",
            source: "BioQuest",
            url: "",
          },
        });
    }

    fetchSpeciesImage();

    return () => {
      isMounted = false;
    };
  }, [species, image, attribution, placeholder_img]);

  useEffect(() => {
    async function getTaxonInfo() {
      try {
        const speciesInfoObj = await FetchTaxonInformation(key);

        if (speciesInfoObj != null) {
          setSpeciesInfo(speciesInfoObj);
        }
      } catch (err) {
        console.log(err);
      }
    }

    getTaxonInfo();
  }, [key]);

  useEffect(() => {
    async function CountriesWhereSpeciesOccurs() {
      try {
        let countriesListReceived = await FetchOccurenceInCoutries(key);
        if (countriesListReceived.length > 0) {
          setCountriesList(countriesListReceived);
        }
      } catch (e) {
        console.log(e);
      }
    }
    CountriesWhereSpeciesOccurs();
  }, [key]);

  function FetchSpeciesData(speciesProfiles, iucnRedListCategory) {
    if (speciesProfiles !== null) {
      let results = speciesProfiles.results;
      let isExtinct = "unknown";
      let taxonCategory = "unknown";
      let obj = results.find((obj) => typeof obj?.extinct === "boolean");
      if (obj) isExtinct = obj.extinct;
      let isTerrestrial = results.find(
        (obj) =>
          obj?.habitat?.toLowerCase() === "terrestrial" ||
          obj?.habitat?.toUpperCase() === "TERRESTRE" ||
          obj?.terrestrial === true,
      );
      if (isTerrestrial) taxonCategory = "Terrestrial";
      let isAquatic = results.find(
        (obj) =>
          obj?.marine === true ||
          obj?.freshwater === true ||
          obj?.habitat?.toLowerCase() === "marine" ||
          obj?.habitat?.toLowerCase() === "freshwater",
      );
      if (isAquatic) taxonCategory = "Aquatic";
      if (isTerrestrial && isAquatic) taxonCategory = "Semi-Aquatic";
      setSpeciesProfiles({ isExtinct, taxonCategory });
    }
    if (iucnRedListCategory !== null)
      setIucnCategory(iucnRedListCategory.category);
  }

  useEffect(() => {
    let speciesProfiles, iucnRedListCategory;
    async function CallInfoMethods() {
      try {
        speciesProfiles = await GetSpeciesProfiles(key);
      } catch (err) {
        speciesProfiles = null;
      }
      try {
        iucnRedListCategory = await GetIUCNRedListCategory(key);
      } catch (err) {
        iucnRedListCategory = null;
      }
      FetchSpeciesData(speciesProfiles, iucnRedListCategory);
    }
    CallInfoMethods();
  }, [key]);

  const licenseURL =
    imageData?.attribution?.licenseURL ||
    LICENSE_URLS[imageData?.attribution?.licenseCode] ||
    null;
  const isPlaceholder =
    !imageData?.image || imageData?.attribution?.source === "BioQuest";
  const displayName = species?.vernacularName
    ? species.vernacularName[0].toUpperCase() + species.vernacularName.slice(1)
    : species?.canonicalName
      ? species.canonicalName[0].toUpperCase() + species.canonicalName.slice(1)
      : "";

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center font-family-normal">
        <p className="text-lg font-semibold text-primary-text-green">
          Something went wrong
        </p>
        <p className="mt-2 text-sm text-zinc-600">Error: {error}</p>
      </div>
    );
  }
  if (!species) {
    return (
      <>
        <div className="flex h-full w-full justify-center items-center animate-spin">
          <div className="w-10 h-10 md:w-14 md:h-14 bg-transparent border-2 border-zinc-200/80 rounded-full border-t-primary-text-green border-t-3 ">
            <div className="flex h-full w-full justify-center items-center animate-spin">
              <div className="w-6 h-6 md:w-10 md:h-10 bg-transparent border-2 border-zinc-200/80 rounded-full border-b-primary-text-green border-b-2 "></div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Put this above your component, or near your Ecology block
  function isJunkDescription(text = "") {
    const t = text.toLowerCase();
    // Museum codes + specimen counts = not a readable description
    if (
      t.includes("amnh") ||
      t.includes("fmnh") ||
      t.includes("mnhn") ||
      t.includes("mzusp") ||
      t.includes("(n =") ||
      t.includes("nd =")
    ) {
      return true;
    }
    // Too many numbers / codes = specimen list
    const digits = (text.match(/\d/g) || []).length;
    if (text.length > 0 && digits / text.length > 0.25) return true;

    return false;
  }

  function AddToJournal() {
    let journalSpecies = JSON.parse(localStorage.getItem("bioquest-journal"));
    let duplicate = false;

    if (journalSpecies === null) {
      journalSpecies = [];
    } else {
      duplicate = journalSpecies.some((obj) => obj.taxonKey === key);
    }

    if (!duplicate) {
      localStorage.setItem(
        "bioquest-journal",
        JSON.stringify([
          ...journalSpecies,
          {
            taxonKey: key,
            canonicalName: species.canonicalName,
            vernacularName: species.vernacularName,
            heroImage: imageData,
          },
        ]),
      );

      setToastMsg("Species added to Journal Successfully!");
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 1500);
    } else {
      setToastMsg("Species is already added to Journal!");
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 1500);
    }
    setJournalList(JSON.parse(localStorage.getItem("bioquest-journal")));
  }

  return (
    <div className="min-h-screen  font-family-normal text-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3 pb-10">
        {/* TOP BAR - info, so font-family-normal */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span>Explore</span>
            <span className="text-zinc-300">/</span>
            <span className="capitalize">
              {speciesCategory?.replace("And", " & ") || "Species"}
            </span>
            <span className="text-zinc-300">/</span>
            <span className="font-medium text-primary-text-green truncate">
              {displayName}
            </span>
          </div>

          <button
            type="button"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full bg-primary-text-green px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-green active:scale-[0.98] cursor-pointer lg:px-5 lg:py-2.5 lg:text-"
            onClick={() => AddToJournal()}
          >
            <span className="text-base leading-none">+</span> Add to My Journal
          </button>
        </div>
        {/* HERO */}
        <div className="grid grid-cols-1 gap-5 lg:gap-6 lg:grid-cols-[420px_1fr] items-stretch">
          {/* LEFT: Image */}
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <div className="aspect-[4/3] w-full shrink-0 bg-light-green-theme/40 overflow-hidden">
              {isPlaceholder ? (
                <img
                  src={placeholder_img}
                  alt="Category placeholder"
                  className="h-full w-full object-contain p-8 opacity-75"
                />
              ) : (
                <img
                  src={imageData?.image}
                  alt={displayName}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>

            {imageData?.attribution && (
              <div className="border-t border-zinc-100 px-5 py-3">
                <p className="text-xl font-semibold uppercase tracking-[0.08em] text-zinc-400">
                  Image Attribution
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  Photo by{" "}
                  <span className="font-medium text-zinc-900">
                    {imageData.attribution.attribution || "Unknown"}
                  </span>
                  {imageData.attribution.url && (
                    <>
                      {" · "}
                      <a
                        href={imageData.attribution.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-forest-green underline underline-offset-2 hover:text-primary-text-green"
                      >
                        {imageData.attribution.source || "View source"}
                      </a>
                    </>
                  )}
                  {" · "}
                  {licenseURL ? (
                    <a
                      href={licenseURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-forest-green underline underline-offset-2 hover:text-primary-text-green"
                    >
                      {imageData.attribution.licenseCode?.toUpperCase() ||
                        "View licence"}
                    </a>
                  ) : (
                    imageData.attribution.licenseCode || "Not specified"
                  )}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Title + Details */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7">
            <div>
              {/* TITLE ONLY - Agbalumo */}
              <h1
                className="font-fancy text-2xl md:text-3xl lg:text-4xl leading-tight  font-semibold bg-gradient-second text-transparent inline-block"
                style={{ backgroundClip: "text" }}
              >
                {displayName}
              </h1>
              {/* Info - normal font */}
              <p className="mt-1.5 text-regular text-[18px] italic text-zinc-600">
                {species.canonicalName}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {iucnCategory && (
                  <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700 ring-1 ring-red-100">
                    IUCN: {iucnCategory}
                  </span>
                )}
                {speciesProfiles && (
                  <>
                    <span className="inline-flex items-center rounded-full bg-light-green-theme/60 px-3 py-1 text-xs font-medium text-primary-text-green ring-1 ring-forest-green/15">
                      Habitat: {speciesProfiles.taxonCategory}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-light-green-theme/60 px-3 py-1 text-xs font-medium text-primary-text-green ring-1 ring-forest-green/15">
                      {speciesProfiles.isExtinct ? "Extinct" : "Extant"}
                    </span>
                  </>
                )}
                <span className="inline-flex items-center rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200 capitalize">
                  {speciesCategory?.replace("And", " & ") || "Species"}
                </span>
              </div>

              {parasArray[0] && (
                <p className="mt-5 text-regular leading-[1.75] text-zinc-700 line-clamp-3">
                  {parasArray[0]}
                </p>
              )}
            </div>

            {/* Stats - labels + info, normal font */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-zinc-100 pt-5">
              {[
                ["Kingdom", species.kingdom],
                ["Class", species.class],
                ["Order", species.order],
                ["Family", species.family],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className=" font-semibold uppercase tracking-wider text-zinc-400">
                    {label}
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-zinc-900">
                    {value || "—"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Mobile button */}
        <button
          type="button"
          className="sm:hidden mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-primary-text-green px-6 py-3 text-sm font-medium text-white cursor-pointer"
        >
          <span className="text-base leading-none">+</span> Add to My Journal
        </button>
        {/* BODY */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px] items-start">
          <div className="flex min-w-0 flex-col gap-6">
            {parasArray.length > 0 && (
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7">
                {/* TITLE ONLY - Agbalumo, small + normal weight so it stays minimalist */}
                <h2 className="font-fancy text-xl font-normal text-primary-text-green">
                  Species Info
                </h2>
                <div className="mt-4 space-y-4">
                  {parasArray.map((para, index) => (
                    <p
                      key={index}
                      className="text-regular leading-[1.8] text-zinc-700"
                    >
                      {para}
                    </p>
                  ))}
                </div>
                <div className="mt-5 rounded-lg bg-zinc-50 px-3 py-2.5 text-xs text-zinc-600">
                  {briefSummary?.key === "-100" ? (
                    <p>Copyrights @ EOL</p>
                  ) : (
                    <>
                      <p>
                        Source:{" "}
                        <a
                          href={`https://en.wikipedia.org/wiki/${briefSummary?.key}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-forest-green underline"
                        >
                          Wikipedia — {briefSummary?.key}
                        </a>
                      </p>
                      <p className="mt-0.5">
                        Text licensed under CC BY-SA 4.0.
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}

            {speciesAttributes.length > 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7">
                <h2 className="font-fancy text-xl font-normal text-primary-text-green">
                  Key Attributes
                </h2>
                <ul className="mt-4 space-y-3">
                  {speciesAttributes.map((attrSentence, indx) => (
                    <li
                      key={indx}
                      className="flex gap-2.5 text-regular leading-relaxed text-zinc-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-green/60" />
                      <span>
                        {attrSentence[0].toUpperCase() + attrSentence.slice(1)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-zinc-200 bg-white/60 p-5 text-sm text-zinc-600">
                No attributes found for this species yet.
              </div>
            )}

            {featuredSpec?.facts?.length > 0 && (
              <div className="rounded-2xl border border-forest-green/10 bg-theme-2 p-5 sm:p-7">
                <h2 className="font-fancy text-xl font-normal text-primary-text-green">
                  Did you know?
                </h2>
                <ul className="mt-4 space-y-3">
                  {featuredSpec.facts.map((fact, indx) => (
                    <li
                      key={indx}
                      className="flex gap-2.5 text-regular leading-relaxed text-zinc-800"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-green/70" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
                {featuredSpec.factSource && (
                  <a
                    href={featuredSpec.factSource}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block text-sm font-medium text-forest-green underline underline-offset-2 hover:text-primary-text-green"
                  >
                    Fact Source ↗
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <div className="px-5 sm:px-6 pt-5 pb-3">
                <h2 className="font-fancy text-xl font-normal text-primary-text-green">
                  Taxonomic Classification
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-light-green-theme/50 text-primary-text-green">
                      <th className="px-5 py-2.5  font-semibold uppercase tracking-wider">
                        Rank
                      </th>
                      <th className="px-5 py-2.5 font-semibold uppercase tracking-wider">
                        Classification
                      </th>
                    </tr>
                  </thead>
                  <tbody className="[&_tr]:border-b [&_tr]:border-zinc-100 [&_tr:last-child]:border-0">
                    {species.kingdom && (
                      <tr>
                        <td className="px-5 py-3 text-zinc-500">Kingdom</td>
                        <td className="px-5 py-3 font-medium text-zinc-900">
                          {species.kingdom}
                        </td>
                      </tr>
                    )}
                    {species.phylum && (
                      <tr>
                        <td className="px-5 py-3 text-zinc-500">Phylum</td>
                        <td className="px-5 py-3 font-medium text-zinc-900">
                          {species.phylum}
                        </td>
                      </tr>
                    )}
                    {species.class && (
                      <tr>
                        <td className="px-5 py-3 text-zinc-500">Class</td>
                        <td className="px-5 py-3 font-medium text-zinc-900">
                          {species.class}
                        </td>
                      </tr>
                    )}
                    {species.order && (
                      <tr>
                        <td className="px-5 py-3 text-zinc-500">Order</td>
                        <td className="px-5 py-3 font-medium text-zinc-900">
                          {species.order}
                        </td>
                      </tr>
                    )}
                    {species.family && (
                      <tr>
                        <td className="px-5 py-3 text-zinc-500">Family</td>
                        <td className="px-5 py-3 font-medium text-zinc-900">
                          {species.family}
                        </td>
                      </tr>
                    )}
                    {species.genus && (
                      <tr>
                        <td className="px-5 py-3 text-zinc-500">Genus</td>
                        <td className="px-5 py-3 font-medium text-zinc-900">
                          {species.genus}
                        </td>
                      </tr>
                    )}
                    {species.species && (
                      <tr>
                        <td className="px-5 py-3 text-zinc-500">Species</td>
                        <td className="px-5 py-3 font-medium italic text-zinc-900">
                          {species.species}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
              <h3 className="font-fancy text-xl font-normal text-primary-text-green">
                At a Glance
              </h3>
              <div className="mt-2 divide-y divide-zinc-100 text-sm">
                <div className="flex justify-between py-2.5">
                  <span className="text-zinc-500">Conservation Status</span>
                  <span className="font-medium text-zinc-900">
                    {iucnCategory || "—"}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-zinc-500">Habitat</span>
                  <span className="font-medium text-zinc-900">
                    {speciesProfiles?.taxonCategory || "—"}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-zinc-500">Extinct?</span>
                  <span className="font-medium text-zinc-900">
                    {speciesProfiles
                      ? speciesProfiles.isExtinct
                        ? "Yes"
                        : "No"
                      : "—"}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-zinc-500">Category</span>
                  <span className="font-medium capitalize text-zinc-900">
                    {speciesCategory?.replace("And", " & ") || "—"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ECOLOGY & BEHAVIOUR — GBIF Taxon Profile */}
        {speciesInfo && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7 mt-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-fancy text-xl font-normal text-primary-text-green">
                  Ecology & Behaviour
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  How this species lives, moves, feeds and reproduces.
                </p>
              </div>
              <span className="mt-1 shrink-0 rounded-full bg-light-green-theme/60 px-2.5 py-1 text- font-medium uppercase tracking-wider text-primary-text-green ring-1 ring-forest-green/15">
                GBIF
              </span>
            </div>

            <div className="mt-5 divide-y divide-zinc-100">
              {[
                {
                  label: "Biology & Ecology",
                  value: speciesInfo?.biology_ecology?.measurementValue,
                },
                {
                  label: "Activity",
                  value: speciesInfo?.activity?.measurementValue,
                },
                {
                  label: "Description",
                  value: speciesInfo?.description?.measurementValue,
                },
                {
                  label: "Food & Feeding",
                  value: speciesInfo?.food_feeding?.measurementValue,
                },
                {
                  label: "Breeding",
                  value: speciesInfo?.breeding?.measurementValue,
                },
              ]
                .filter((item) => {
                  if (!item.value?.trim()) return false;
                  // Hide junk only for Description, keep other sections as they are
                  if (
                    item.label === "Description" &&
                    isJunkDescription(item.value)
                  ) {
                    return false;
                  }
                  return true;
                })
                .map((item) => {
                  const isExpanded = !!expandedSections[item.label];

                  return (
                    <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-400">
                        {item.label}
                      </h3>
                      <p className="mt-2 text-regular leading-[1.8] text-zinc-700">
                        {isExpanded ? (
                          <>{item.value.split(".").slice(1).join(".")} </>
                        ) : (
                          <>
                            {item.value.split(".").slice(1, 4).join(".")}{" "}
                            <span
                              className="px-2 rounded- cursor-pointer bg-light-green-theme/25 py- mx-2 text-forest-green border border-forest-green/30 text- md:text-"
                              onClick={() => {
                                setExpandedSections((prev) => ({
                                  ...prev,
                                  [item.label]: true,
                                }));
                              }}
                            >
                              Load more...
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  );
                })}
            </div>

            <p className="mt-5 rounded-lg bg-zinc-50 px-3 py-2.5 text-xs text-zinc-600">
              Source: GBIF Species Profile
            </p>
          </div>
        )}
        {/* COUNTRIES — Colourful badges */}
        {countriesList?.filter((c) => c !== "Unknown Region").length > 0 && (
          <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-fancy text-xl font-normal text-primary-text-green">
                  Where {displayName} Is Found
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  Countries where this species has been recorded on GBIF.
                </p>
              </div>
              <span className="mt-1 shrink-0 rounded-full bg-light-green-theme/60 px-2.5 py-1 text- font-medium uppercase tracking-wider text-primary-text-green ring-1 ring-forest-green/15">
                {countriesList.filter((c) => c !== "Unknown Region").length}{" "}
                Countries
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[...new Set(countriesList)]
                .filter((country) => country !== "Unknown Region")
                .sort()
                .map((country) => {
                  // soft pastel palette — colourful but still elegant, not neon
                  const COUNTRY_COLORS = [
                    "bg-purple-50 text-purple-700 ring-purple-200",
                    "bg-yellow-50 text-yellow-800 ring-yellow-200",
                    "bg-pink-50 text-pink-700 ring-pink-200",
                    "bg-blue-50 text-blue-700 ring-blue-200",
                    "bg-orange-50 text-orange-700 ring-orange-200",
                    "bg-teal-50 text-teal-700 ring-teal-200",
                    "bg-rose-50 text-rose-700 ring-rose-200",
                    "bg-lime-50 text-lime-800 ring-lime-200",
                    "bg-indigo-50 text-indigo-700 ring-indigo-200",
                    "bg-amber-50 text-amber-800 ring-amber-200",
                  ];

                  // stable colour from country name — India is always purple, Nepal always yellow, etc.
                  let hash = 0;
                  for (let i = 0; i < country.length; i++) {
                    hash += country.charCodeAt(i);
                  }
                  const colorClass =
                    COUNTRY_COLORS[hash % COUNTRY_COLORS.length];

                  return (
                    <span
                      key={country}
                      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ${colorClass}`}
                    >
                      {country}
                    </span>
                  );
                })}
            </div>

            <p className="mt-5 rounded-lg bg-zinc-50 px-3 py-2.5 text-xs text-zinc-600">
              Based on GBIF occurrence records — this shows where it has been
              recorded, not population count.
            </p>
          </div>
        )}
        {/* MAP */}
        <div className="relative z-0 isolate mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          <div className="px-5 sm:px-6 pt-5">
            <h2 className="font-fancy text-xl font-normal text-primary-text-green">
              Recorded Occurrences
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Where {displayName} has been recorded. This shows GBIF occurrence
              records, not population count.
            </p>
          </div>
          <div className="p-3 sm:p-4 pt-3">
            <SpeciesOccurrenceMap
              key={key}
              taxonKey={key}
              vernacularName={species.vernacularName}
              scientificName={species.canonicalName}
              center={[20, 0]}
            />
          </div>
        </div>
        {showToast ? (
          toastMsg.includes("Success") ? (
            <div className="fixed bottom-3 left-[50%]  -translate-[50%]  z-100000 bg-primary-text-green text-white px-3 py-1.5 tab-4 font-medium text-[13px] md:text-[18px] font-family-normal rounded-2xl border border-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="white"
                className="size-6 inline pr-1.5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m4.5 12.75 6 6 9-13.5"
                />
              </svg>{" "}
              {toastMsg}
            </div>
          ) : (
            <div className="fixed bottom-3 left-[50%]  -translate-[50%]  z-100000 bg-primary-text-green text-white px-3 py-1.5 tab-4 font-medium text-[13px] md:text-[18px] font-family-normal rounded-2xl border border-white">
              {toastMsg}
            </div>
          )
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}
