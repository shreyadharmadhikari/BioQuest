import { useEffect, useState } from "react";
import { SearchSpeciesGBIF } from "../services/fetchData";

function SearchSpecies({ searchQueryString, loadOffset }) {
  const [searchResults, setSearchResults] = useState([]);

  console.log(searchResults);

  useEffect(() => {
    async function SearchSpeciesByName() {
      console.log("here");
      let [res1, res2] = await Promise.allSettled([
        SearchSpeciesGBIF(searchQueryString, 4, loadOffset * 4, "VERNACULAR"),
        SearchSpeciesGBIF(searchQueryString, 4, loadOffset * 4, "SCIENTIFIC"),
      ]);

      let speciesList1 = [];
      let speciesList2 = [];

      if (res1.status === "fulfilled") {
        speciesList1 = res1.value;
      }
      if (res2.status === "fulfilled") {
        speciesList2 = res2.value;
      }

      let uniqueSet = new Set([
        ...speciesList1,
        ...speciesList2,
        ...searchResults,
      ]);
      let finalArr = Array.from(uniqueSet);
      console.log(finalArr);

      setSearchResults(finalArr);
    }

    SearchSpeciesByName();

    // async function SearchSpeciesByScientificName() {

    // }
    // SearchSpeciesByScientificName();
  }, [searchQueryString, loadOffset]);

  let i = 0;

  return (
    <>
      {searchResults.map((obj) => {
        if (i < loadOffset * 4 + 4) {
          i++;
          return <span key={obj.taxonID}>{obj.scientificName}</span>;
        }
      })}
    </>
  );
}

export default SearchSpecies;
