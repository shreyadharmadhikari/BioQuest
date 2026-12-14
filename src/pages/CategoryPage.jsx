import { useEffect, useState, useRef, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SpeciesCard from "./SpeciesCard";
import { GetImage, FetchByTaxonGroup } from "../services/fetchData";
import placeholderImage from "../assets/placeholder_img.png";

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

const CATEGORY_INFO = {
  mammals: {
    key: 359,
    description:
      "Meet the incredible mammals of our planet, from majestic wild predators to gentle giants and remarkable creatures of the deep.",
    orders: GBIF_HIGHER_TAXON_KEYS.mammals,
  },

  birds: {
    key: 212,
    description:
      "Discover the fascinating world of birds, from colorful songbirds to powerful birds of prey soaring across the skies.",
    orders: GBIF_HIGHER_TAXON_KEYS.birds,
  },

  reptiles: {
    key: 3596,
    description:
      "Venture into the world of reptiles, where ancient survivors, masterful hunters, and remarkable masters of camouflage thrive.",
    orders: GBIF_HIGHER_TAXON_KEYS.reptiles,
  },

  amphibians: {
    key: 131,
    description:
      "Explore the extraordinary lives of frogs, toads, and salamanders that thrive in the delicate balance between land and water.",
    orders: GBIF_HIGHER_TAXON_KEYS.amphibians,
  },

  insects: {
    key: 216,
    description:
      "Discover the tiny yet extraordinary creatures that pollinate plants, shape ecosystems, and reveal the hidden wonders of the natural world.",
    orders: GBIF_HIGHER_TAXON_KEYS.insectsAndInvertebrates,
  },

  plantae: {
    key: 6,
    description:
      "Discover the green wonders that breathe life into our planet—from towering trees to delicate wildflowers.",
    orders: GBIF_HIGHER_TAXON_KEYS.plantsAndTrees,
  },

  aquaticLife: {
    key: 1000,
    description:
      "Dive into a world of vibrant coral reefs, colourful fish, and mysterious ocean giants. Discover the incredible life thriving beneath the waves.",
    orders: GBIF_HIGHER_TAXON_KEYS.aquatic,
  },
};

const PLACEHOLDER = {
  image: placeholderImage,
  attribution: {
    licenseCode: "N/A",
    licenseURL: "",
    attribution: "BioQuest",
    source: "BioQuest",
    url: "",
  },
};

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
  null,
];

export default function SpeciesByCategory() {
  const { category: speciesClass } = useParams();
  const navigate = useNavigate();

  const categoryInfo = CATEGORY_INFO[speciesClass];
  const highertaxon_key = categoryInfo?.key ?? 0;

  const [imagesData, setImagesData] = useState([]);
  const [speciesArr, setSpeciesArr] = useState([]);
  const [startingPageNum, setStartingPageNum] = useState(1);
  const [activePage, setActivePage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [empty, setEmpty] = useState(false);

  // if (imagesData) console.log(imagesData[0]);

  const imageCacheRef = useRef(new Map());

  // Derive English vernacular names only when speciesArr changes.
  const vernacularNames = useMemo(() => {
    return speciesArr.map((species) => {
      const englishName = (species?.vernacularNames || []).find(
        (item) => item.language === "eng",
      );

      return englishName?.vernacularName || species.canonicalName;
    });
  }, [speciesArr]);

  // Fetch species data from GBIF.
  useEffect(() => {
    if (!categoryInfo) return;

    let isMounted = true;

    async function fetchSpeciesData() {
      setLoading(true);
      setEmpty(false);
      setSpeciesArr([]);
      setImagesData([]);

      try {
        const ordersSelected = categoryInfo.orders.slice(
          (activePage - 1) * 4,
          activePage * 4,
        );

        const speciesGroups = await Promise.allSettled(
          ordersSelected.map((higherTaxonKey) =>
            FetchByTaxonGroup(higherTaxonKey, startingPageNum - 1),
          ),
        );

        if (!isMounted) return;

        const fetchedSpecies = speciesGroups.flatMap((result) => {
          if (
            result.status === "fulfilled" &&
            Array.isArray(result.value?.results)
          ) {
            return result.value.results;
          }

          return [];
        });

        if (fetchedSpecies.length > 0) {
          setSpeciesArr(fetchedSpecies);
          setEmpty(false);
        } else {
          setSpeciesArr([]);
          setEmpty(true);
        }
      } catch (error) {
        console.error("Error fetching species data:", error);

        if (isMounted) {
          setSpeciesArr([]);
          setEmpty(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchSpeciesData();

    return () => {
      isMounted = false;
    };
  }, [activePage, startingPageNum, categoryInfo]);

  // Fetch images independently after GBIF species data is available.
  useEffect(() => {
    if (!speciesArr.length) return;

    let isMounted = true;

    setImagesData(speciesArr.map(() => PLACEHOLDER));

    function GetUsableINatPhoto(results) {
      if (!Array.isArray(results)) return null;

      for (let count = 0; count < Math.min(results.length, 5); count++) {
        const photo = results[count]?.taxon?.default_photo;
        const licenseCode = photo?.license_code;

        if (
          photo?.medium_url?.startsWith("https://") &&
          ALLOWED_LICENSES.includes(licenseCode)
        ) {
          return {
            image: photo.medium_url,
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

    async function FetchSpeciesImage(species, index) {
      const canonicalName = species.canonicalName;
      const commonName = vernacularNames[index];

      const cacheKey = canonicalName?.trim().toLowerCase();

      // Return cached results when available.
      if (cacheKey && imageCacheRef.current.has(cacheKey)) {
        return imageCacheRef.current.get(cacheKey);
      }

      let image = null;

      // First: search using the scientific name.
      try {
        const response = await GetImage(canonicalName);
        image = GetUsableINatPhoto(response?.results);
      } catch (error) {
        console.warn(`Scientific-name search failed: ${canonicalName}`, error);
      }

      // Second: search using the English common name.
      if (
        !image &&
        commonName &&
        commonName.trim().toLowerCase() !== cacheKey
      ) {
        try {
          const response = await GetImage(commonName);
          image = GetUsableINatPhoto(response?.results);
        } catch (error) {
          console.warn(`Common-name search failed: ${commonName}`, error);
        }
      }

      const finalImage = image || PLACEHOLDER;

      if (cacheKey) {
        imageCacheRef.current.set(cacheKey, finalImage);
      }

      return finalImage;
    }

    async function FetchImages() {
      let nextIndex = 0;

      async function worker() {
        while (isMounted) {
          const index = nextIndex++;

          if (index >= speciesArr.length) return;

          const image = await FetchSpeciesImage(speciesArr[index], index);

          if (!isMounted) return;

          setImagesData((previousImages) => {
            const updatedImages = [...previousImages];
            updatedImages[index] = image;
            return updatedImages;
          });
        }
      }

      const concurrency = Math.min(8, speciesArr.length);

      await Promise.all(Array.from({ length: concurrency }, () => worker()));
    }

    FetchImages();

    return () => {
      isMounted = false;
    };
  }, [speciesArr, vernacularNames]);

  // Invalid category handling.
  if (!categoryInfo) {
    return (
      <div className="flex-1 bg-zinc-50 flex flex-col justify-center items-center">
        <h1 className="font-family-normal text-2xl md:text-4xl text-zinc-950 block text-center">
          Category Not Found!
        </h1>

        <p className="font-family-normal text-sm md:text-[20px] text-zinc-400 italic block text-center py-5">
          Error: The category you are searching for does not exist. Try
          searching another category.
        </p>

        <button
          onClick={() => navigate("/explore")}
          className="font-family-normal bg-primary-text-green text-white text-xl px-8 py-2 rounded-2xl cursor-pointer hover:bg-green-800"
        >
          Back to Explore
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col min-h-screen w-full justify-start gap-2 items-center">
        <div className="w-full">
          <div className="my-2 px-4">
            <h1 className="text-2xl/relaxed md:text-3xl/relaxed text-primary-text-green mt-3 mb-1 pt-2 font-semibold text-center">
              Discover the World of{" "}
              {speciesClass[0].toUpperCase() + speciesClass.slice(1)}
            </h1>

            <p className="text-[14px] md:text-[18px] text-zinc-500 font-normal text-center">
              {categoryInfo.description}
            </p>
          </div>

          <hr className="border-t-2 border-zinc-100 my-3.5 w-full" />

          <div className="grid w-full grid-cols-1 items-center gap-4 px-3 py-4 sm:px-4 md:grid-cols-[1fr_auto_1fr] md:gap-3 lg:px-6">
            <div className="hidden md:block" />

            {/* Pagination */}
            <div className="flex w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <button
                disabled={startingPageNum === 1}
                className="rounded-2xl border cursor-pointer border-zinc-300 bg-zinc-200 px-2.5 py-2 text-xs font-medium text-[#080808] transition hover:bg-zinc-300 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
                onClick={() => {
                  if (startingPageNum > 1) {
                    setStartingPageNum((previous) => previous - 5);
                  }
                  setActivePage(1);
                }}
              >
                Previous
              </button>

              {[0, 1, 2, 3, 4].map((pageIndex) => (
                <button
                  key={pageIndex}
                  aria-current={
                    activePage === pageIndex + 1 ? "page" : undefined
                  }
                  className={`min-w-8 rounded-full px-2 py-2 text-sm font-medium cursor-pointer transition sm:min-w-10 sm:px-3 sm:text-base ${
                    activePage === pageIndex + 1
                      ? "bg-[#025a02] text-white"
                      : "bg-white text-[#080808] hover:bg-zinc-200"
                  }`}
                  onClick={() => setActivePage(pageIndex + 1)}
                >
                  {startingPageNum + pageIndex}
                </button>
              ))}

              <button
                disabled={startingPageNum >= 96}
                className="rounded-2xl border cursor-pointer border-zinc-300 bg-zinc-200 px-3 py-2 text-xs font-medium text-[#080808] transition hover:bg-zinc-300 sm:px-4 sm:text-sm disabled:cursor-not-allowed"
                onClick={() => {
                  if (startingPageNum < 96) {
                    setStartingPageNum((previous) => previous + 5);
                    setActivePage(1);
                  }
                }}
              >
                Next
              </button>
            </div>

            {/* Back to Explore */}
            <div className="flex justify-center md:justify-end md:pr-4 lg:pr-6">
              <button
                onClick={() => navigate("/explore", { replace: true })}
                className="inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-2xl border border-[#025a02] bg-white px-4 py-2.5 text-sm font-semibold text-[#025a02] transition hover:bg-[#025a02] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#025a02] sm:px-5"
              >
                <span aria-hidden="true">←</span>
                Back to Explore
              </button>
            </div>
          </div>
        </div>

        {/* Species and loading section */}
        {loading ? (
          <div className="flex-1 flex w-full justify-center items-center py-20">
            <div className="flex justify-center items-center animate-spin">
              <div className="w-10 h-10 md:w-14 md:h-14 bg-transparent border-2 border-zinc-200/80 rounded-full border-t-primary-text-green border-t-3">
                <div className="flex h-full w-full justify-center items-center animate-spin">
                  <div className="w-6 h-6 md:w-10 md:h-10 bg-transparent border-2 border-zinc-200/80 rounded-full border-b-primary-text-green border-b-2"></div>
                </div>
              </div>
            </div>
          </div>
        ) : empty ? (
          <div className="flex-1 flex-col justify-center items-center py-6">
            <div className="text-2xl md:text-3xl text-zinc-700">
              Found No Species to Display
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full gap-7 px-4 mb-6 mt-4">
            {speciesArr.map((species, index) => (
              <SpeciesCard
                speciesObj={species}
                speciesClass={speciesClass}
                key={species.key}
                speciesKey={species.key}
                image={imagesData[index]?.image || placeholderImage}
                imgAttribution={
                  imagesData[index]?.attribution || PLACEHOLDER.attribution
                }
                common_name={vernacularNames[index]}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
