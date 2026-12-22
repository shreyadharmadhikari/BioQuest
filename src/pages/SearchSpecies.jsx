import { useEffect, useState } from "react";
import { SearchSpeciesGBIF, FetchSpeciesByKey } from "../services/fetchData";
import { fetchSpeciesImage } from "../services/fetchSpeciesImage";
import placeholder from "../assets/placeholder_img.png";
import SpeciesCard from "./SpeciesCard";

function SearchSpecies({ searchQueryString }) {
  const [searchResults, setSearchResults] = useState([]);
  const [searchImagesArr, setSearchImagesArr] = useState([]);
  const [filteredOrderedArr, setFilteredOrderedArr] = useState([]);
  const [speciesObjArr, setSpeciesObjArr] = useState([]);
  const [filteredFlag, setFilteredFlag] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cardsCount, setCardsCount] = useState(8);
  // const [loadOffset, setLoadOffset] = useState(0);

  // console.log(searchResults);

  // Effect for API calls for Search term and get search results
  useEffect(() => {
    async function SearchSpeciesByName() {
      let [res1, res2] = await Promise.allSettled([
        SearchSpeciesGBIF(searchQueryString, 50, 0, "VERNACULAR"),
        SearchSpeciesGBIF(searchQueryString, 50, 0, "SCIENTIFIC"),
      ]);

      let speciesList1 = [];
      let speciesList2 = [];

      // console.log(res2.value);

      if (res1.status === "fulfilled") {
        speciesList1 = res1.value;
      }
      if (res2.status === "fulfilled") {
        speciesList2 = res2.value;
      }

      let speciesList2TaxonIDs = speciesList2.map((obj) => obj.taxonID);
      let finalArr = [];

      speciesList1.map((obj) => {
        if (!speciesList2TaxonIDs.includes(obj.taxonID)) {
          finalArr.push(obj);
        }
      });

      finalArr.push(...speciesList2);

      if (finalArr.length === 0) {
        setSearchResults("not-found");
        setLoading(false);
      } else {
        setSearchResults(finalArr);
      }
    }

    SearchSpeciesByName();

    return () => {
      setSearchResults([]);
      setSearchImagesArr([]);
      setSpeciesObjArr([]);
      setCardsCount(8);
      setLoading(true);
    };
  }, [searchQueryString]);

  // Effect to filter data and reorder the data from search results
  useEffect(() => {
    if (searchResults.length > 0 && searchResults !== "not-found") {
      let filteredSearchResults = searchResults.map((obj) => {
        let filter = true;

        let kingdomRank =
          obj.classification.find(
            (rankObj) => rankObj?.taxonRank?.toLowerCase() === "kingdom",
          ) || null;

        if (kingdomRank) {
          if (
            kingdomRank.label.toLowerCase() === "animalia" ||
            kingdomRank.label.toLowerCase() === "plantae"
          ) {
            filter = true;
          } else {
            filter = false;
          }
        } else {
          filter = false;
        }

        if (
          filter &&
          (obj.taxonRank.toLowerCase() === "species" ||
            obj.taxonRank.toLowerCase() === "subspecies")
        ) {
          filter = true;
        } else {
          filter = false;
        }

        if (filter && obj.scientificName) {
          filter = true;
        } else {
          filter = false;
        }

        if (filter === true) {
          return obj;
        } else {
          return undefined;
        }
      });

      filteredSearchResults = filteredSearchResults.filter(
        (obj) => obj !== undefined,
      );

      let reorderedSearchResults = [];

      const tier1SearchRes = filteredSearchResults.filter(
        (obj) =>
          obj?.vernacularNames?.find(
            (vObj) =>
              vObj?.language === "eng" &&
              vObj?.vernacularName?.toLowerCase() ===
                searchQueryString.toLowerCase(),
          ) &&
          obj?.classification?.find(
            (sRank) =>
              sRank.taxonRank.toLowerCase() === "class" && sRank.scientificName,
          ),
      );

      const tier2SearchRes = filteredSearchResults.filter(
        (obj) =>
          obj?.scientificName?.toLowerCase() ===
            searchQueryString.toLowerCase() &&
          obj?.classification?.find(
            (sRank) =>
              sRank.taxonRank.toLowerCase() === "class" && sRank.scientificName,
          ),
      );
      const tier3SearchRes = filteredSearchResults.filter(
        (obj) =>
          obj?.taxonRank.toLowerCase() === "subspecies" &&
          obj?.scientificName
            ?.toLowerCase()
            ?.startsWith(tier1SearchRes[0]?.scientificName?.toLowerCase()) &&
          obj?.classification?.find(
            (sRank) =>
              sRank.taxonRank.toLowerCase() === "class" && sRank.scientificName,
          ),
      );

      const tier4Species = filteredSearchResults.filter(
        (obj) =>
          obj?.vernacularNames?.find(
            (vObj) =>
              vObj?.language === "eng" &&
              vObj?.vernacularName
                ?.toLowerCase()
                .endsWith(searchQueryString.toLowerCase()) &&
              vObj?.vernacularName?.toLowerCase() !== searchQueryString,
          ) &&
          obj?.classification?.find(
            (sRank) =>
              sRank.taxonRank.toLowerCase() === "class" && sRank.scientificName,
          ),
      );

      const tier5Species = filteredSearchResults.filter(
        (obj) =>
          obj?.vernacularNames?.find(
            (vObj) =>
              vObj?.language === "eng" &&
              vObj?.vernacularName
                ?.toLowerCase()
                .startsWith(searchQueryString.toLowerCase()) &&
              vObj?.vernacularName.toLowerCase() !== searchQueryString,
          ) &&
          obj?.classification?.find(
            (sRank) =>
              sRank.taxonRank.toLowerCase() === "class" && sRank.scientificName,
          ),
      );

      const tier6Species = filteredSearchResults.filter(
        (obj) =>
          obj?.scientificName
            ?.toLowerCase()
            ?.startsWith(searchQueryString?.toLowerCase()) === true &&
          obj?.classification?.find(
            (sRank) =>
              sRank.taxonRank.toLowerCase() === "class" && sRank.scientificName,
          ),
      );

      const tier7Species = filteredSearchResults.filter(
        (obj) =>
          obj?.scientificName
            ?.toLowerCase()
            ?.includes(searchQueryString?.toLowerCase()) &&
          obj?.classification?.find(
            (sRank) =>
              sRank.taxonRank.toLowerCase() === "class" && sRank.scientificName,
          ),
      );

      reorderedSearchResults = [
        ...tier1SearchRes,
        ...tier2SearchRes,
        ...tier3SearchRes,
        ...tier4Species,
        ...tier5Species,
        ...tier6Species,
        ...tier7Species,
      ];

      const reorderedTaxonIdArr = reorderedSearchResults.map(
        (obj) => obj.taxonID,
      );

      const remainingSpecies = filteredSearchResults.map((obj) => {
        if (!reorderedTaxonIdArr.includes(obj.taxonID)) {
          return obj;
        }
      });

      // console.log(reorderedSearchResults);

      let finalFilteredAndReorderedArr =
        reorderedSearchResults.concat(remainingSpecies);

      finalFilteredAndReorderedArr = finalFilteredAndReorderedArr.filter(
        (obj) => obj !== undefined,
      );

      let uniqueTaxonIDsFilteredSorted = finalFilteredAndReorderedArr.map(
        (obj) => obj.taxonID,
      );

      uniqueTaxonIDsFilteredSorted = Array.from(
        new Set(uniqueTaxonIDsFilteredSorted),
      );

      uniqueTaxonIDsFilteredSorted = uniqueTaxonIDsFilteredSorted.slice(0, 56);

      // console.log(finalFilteredAndReorderedArr);

      if (finalFilteredAndReorderedArr.length < 8) {
        setCardsCount(finalFilteredAndReorderedArr.length);
      }

      setFilteredOrderedArr(uniqueTaxonIDsFilteredSorted);
      setFilteredFlag(true);
    }

    return () => {
      setFilteredOrderedArr([]);
      setFilteredFlag(false);
    };
  }, [searchResults]);

  //Effect to get images for each species in filtered search result
  async function getSpeciesImages() {
    const imagesArr = filteredOrderedArr.map(async (taxonId) => {
      const obj = searchResults.find((obj) => obj.taxonID === taxonId);

      const scientificName = obj?.scientificName;
      const commonName =
        obj?.vernacularNames?.find((obj) => obj.language === "eng")
          ?.vernacularName || scientificName;

      const imgObj = await fetchSpeciesImage(
        scientificName,
        commonName,
        placeholder,
      );
      return imgObj;
    });

    const imgArr = await Promise.all(imagesArr);

    setSearchImagesArr(imgArr);
  }

  // Effect to get Species object given taxonKey by API call.
  async function GetSpeciesByKey(controllerObj) {
    let speciesObjArr = filteredOrderedArr.map(async (taxonKey) => {
      let speciesObj;

      try {
        speciesObj = await FetchSpeciesByKey(taxonKey, controllerObj.signal);
      } catch (e) {
        speciesObj = "not found";
      }

      return speciesObj;
    });

    speciesObjArr = await Promise.all(speciesObjArr);

    setSpeciesObjArr(speciesObjArr);
  }

  useEffect(() => {
    if (
      filteredOrderedArr.length &&
      searchImagesArr.length &&
      speciesObjArr.length
    ) {
      setLoading(false);
    }
  }, [filteredOrderedArr, searchImagesArr, speciesObjArr]);

  useEffect(() => {
    const controller = new AbortController();

    if (filteredFlag) {
      // console.log("called...");
      // console.log(searchResults);
      getSpeciesImages();
      GetSpeciesByKey(controller);
    }

    return () => {
      setSearchImagesArr([]);
      setSpeciesObjArr([]);
      controller.abort();
    };
  }, [filteredOrderedArr]);

  // console.log(searchResults);
  // console.log(speciesObjArr);
  // console.log(searchImagesArr);

  if (searchResults === "not-found") {
    return (
      <div className="flex min-h-[50vh] w-full flex-col items-center justify-center px-4 py-16 text-center">
        <p className="font-fancy text- font-semibold font-stretch-semi-expanded text-zinc-900 md:text-2xl">
          Found no Search Results to display
        </p>
        <p className="mt-2 font-fancy text- font-semibold italic font-stretch-semi-expanded text-zinc-700 md:text-2xl">
          Search right Species name and Try again
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] w-full items-center justify-center px-4 py-16">
        <div className="flex h-10 w-10 animate-spin items-center justify-center rounded-full border-2 border-zinc-200/80 border-t-primary-text-green md:h-14 md:w-14">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-200/80 border-b-primary-text-green md:h-10 md:w-10"></div>
        </div>
      </div>
    );
  }
  function handleLoadMore() {
    if (cardsCount + 8 > filteredOrderedArr.length) {
      setCardsCount(filteredOrderedArr.length);
    } else {
      if (cardsCount < 56) setCardsCount(cardsCount + 8);
    }
  }

  return (
    <>
      <div className="mx-8 my-10 lg:my-6">
        {filteredOrderedArr.length > 0 &&
          searchImagesArr.length > 0 &&
          speciesObjArr.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full gap-7 px-4 mt-4 mb-6">
              {filteredOrderedArr.slice(0, cardsCount).map((taxonId, indx) => {
                const obj = searchResults.find(
                  (obj) => obj.taxonID === taxonId,
                );

                return (
                  <SpeciesCard
                    speciesObj={speciesObjArr[indx]}
                    speciesKey={obj.taxonID}
                    image={searchImagesArr[indx].image}
                    imgAttribution={searchImagesArr[indx].attribution}
                    common_name={speciesObjArr[indx].vernacularName}
                    key={obj.taxonID}
                  />
                );
              })}
            </div>
          )}

        <button
          className={`my-2.5 bg-light-green-theme border-[1px] border-zinc-300  text-zinc-900 hover:bg-primary-text-green hover:text-white text-[14px] md:text-[18px] font-semibold  rounded-2xl  py-0.5 px-8 w-fit mx-auto  ${loading ? "hidden" : cardsCount < filteredOrderedArr.length ? "block" : "hidden"}  ${cardsCount === 56 || cardsCount === filteredOrderedArr.length ? "hidden" : "block"}`}
          onClick={() => handleLoadMore()}
        >
          Load more..
        </button>

        {cardsCount === 56 || cardsCount === filteredOrderedArr.length ? (
          <div className="mt-5 mb-2.5 text-zinc-700 text-[14px] md:text-[18px] font-fancy font-semibold font-stretch-semi-expanded text-center py-2">
            You've reached the end of Search Results
          </div>
        ) : (
          <></>
        )}
      </div>
    </>
  );
}

export default SearchSpecies;
