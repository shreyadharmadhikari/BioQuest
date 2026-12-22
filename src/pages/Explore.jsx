import { useEffect, useState } from "react";
import SpeciesCard from "./SpeciesCard";
import { featuredSpecies } from "../assets/species_curated_list";
import { SearchSpeciesByName } from "../services/fetchData";
import { GetVernacularName } from "../services/fetchData";
import SearchSpecies from "./SearchSpecies";
import mammalLogo from "../assets/mammals_category_logo.png";
import birdsLogo from "../assets/birds_category_logo.png";
import reptilesLogo from "../assets/reptiles_category_logo.png";
import insectsLogo from "../assets/insects_category_logo.png";
import plantaeLogo from "../assets/plantae_category_logo.png";
import amphibians from "../assets/amphibians_category_logo.png";
import aquatic from "../assets/aquatic_category_logo.png";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Explore() {
  const [speciesData, setSpeciesData] = useState([]);
  const [imagesData, setImagesData] = useState([]);
  const [vernacularNames, setVernacularNames] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const navigate = useNavigate();

  const urlSearchTerm = searchParams.get("search");

  useEffect(() => {
    if (urlSearchTerm !== null) {
      setSearchInput(urlSearchTerm);
      setSearchTerm(urlSearchTerm);
    }
    if (urlSearchTerm === null) {
      setSearchInput("");
      setSearchTerm("");
    }
  }, [urlSearchTerm]);

  useEffect(() => {
    if (searchTerm && searchTerm !== searchParams) {
      setSearchParams({ search: searchTerm });
    }
  }, [searchTerm]);

  async function handleFetchByCategory(highertaxon_key) {
    switch (highertaxon_key) {
      case 359:
        navigate("mammals", { state: { highertaxon_key } });
        break;

      case 212:
        navigate("birds", { state: { highertaxon_key } });
        break;

      case 3596:
        navigate("reptiles", { state: { highertaxon_key } });
        break;

      case 131:
        navigate("amphibians", { state: { highertaxon_key } });
        break;

      case 216:
        navigate("insects", { state: { highertaxon_key } });
        break;

      case 6:
        navigate("plantae", { state: { highertaxon_key } });
        break;

      case 1000:
        navigate("aquaticLife", { state: { highertaxon_key } });
        break;
    }
  }

  useEffect(() => {
    async function getData() {
      const speciesData = featuredSpecies.map(async (species) => {
        try {
          const individualSpeciesData = await SearchSpeciesByName(
            species.scientificName,
          );
          if (individualSpeciesData.usageKey) {
            return individualSpeciesData;
          } else {
            return "species not found";
          }
        } catch (err) {
          console.error(err);
          return `species not found`;
        }
      });

      const speciesDataArr = await Promise.all(speciesData);

      setSpeciesData(speciesDataArr);
    }

    getData();
  }, []);

  useEffect(() => {
    if (speciesData.length) {
      let imagesArr = featuredSpecies.map((species) => {
        return species.image;
      });

      setImagesData(imagesArr);

      async function fetchVernacularName() {
        const vernacularNamesData = speciesData.map(async (species) => {
          try {
            if (species === "species not found") {
              return "species not found";
            }
            const vNameRes = await GetVernacularName(species.speciesKey);
            if (vNameRes) {
              return vNameRes;
            } else {
              return species.speciesKey;
            }
          } catch (err) {
            console.error(err);
            return "species not found";
          }
        });

        let vernacularNamesList = await Promise.all(vernacularNamesData);

        vernacularNamesList = vernacularNamesList.map((vname, index) => {
          if (vname === "species not found") {
            return "species not found";
          }
          if (typeof vname === "number" || vname === "not found") {
            return speciesData[index].canonicalName;
          } else {
            return vname;
          }
        });

        setVernacularNames(vernacularNamesList);
      }

      fetchVernacularName();
    }
  }, [speciesData]);

  // console.log(searchTerm);

  {
    if (
      speciesData.length === featuredSpecies.length &&
      vernacularNames.length === featuredSpecies.length
    ) {
      return (
        <>
          <div className="px-6 justify-self-start mb-auto">
            <div className="mt-4 pt-2 text-center">
              <h1 className="text-forest-green text-3xl md:text-4xl font-semibold font-family-normal">
                Explore the Living World.
              </h1>
              <p className="text-primary-text-green font-family-normal-normal text-[1rem] py-1">
                From the tiniest organisms to Earth's most magnificent wildlife,
                discover the incredible diversity of life on our planet.
              </p>
            </div>

            <div className="relative mx-auto my-4 flex h-fit w-full flex-col items-stretch justify-center gap-2 sm:w-5/6 sm:flex-row sm:items-center md:w-3/4 lg:w-1/2">
              <div className="relative w-full min-w-0 flex-1 sm:w-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 stroke-zinc-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>

                <input
                  type="text"
                  inputMode="search"
                  enterKeyHint="search"
                  name="bioquest-species-query"
                  value={searchInput}
                  id="search-species"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="block h-11 w-full min-w-0 rounded-xl border border-zinc-300 bg-white py-2.5 pr-3 pl-10 text-base text-zinc-900 caret-primary-text-green shadow-sm transition outline-none placeholder:text-zinc-400 hover:bg-white focus:border-primary-text-green focus:bg-white focus:ring-2 focus:ring-primary-text-green/20 active:bg-white sm:h-12 sm:pl-11 sm:text-[1.1rem]"
                  placeholder="Search species by common or scientific name..."
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setSearchTerm(searchInput);
                    }
                  }}
                />
              </div>

              <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
                <button
                  type="button"
                  aria-hidden={searchTerm === ""}
                  tabIndex={searchTerm !== "" ? 0 : -1}
                  className={`w-max rounded-2xl border-2 border-red-600/70 bg-white px-3 py-1 font-fancy text-xs whitespace-nowrap text-red-600/70 shadow-sm transition-all duration-300 ease-out hover:cursor-pointer hover:bg-red-50 focus:ring-2 focus:ring-red-600/30 focus:outline-none active:scale-95 sm:absolute sm:top-full sm:left-1/2 sm:z-20 sm:mt-2 sm:text-sm lg:top-1/2 lg:left-full lg:mt-0 lg:ml-4 lg:text- ${
                    searchTerm !== ""
                      ? "pointer-events-auto translate-y-0 scale-100 opacity-100 sm:-translate-x-1/2 lg:translate-x-0 lg:-translate-y-1/2"
                      : "pointer-events-none -translate-y-1 scale-95 opacity-0 sm:-translate-x-1/2 lg:-translate-x-2 lg:-translate-y-1/2"
                  }`}
                  onClick={() => {
                    setSearchParams({});
                    setSearchTerm("");
                    setSearchInput("");
                  }}
                >
                  Clear Search
                </button>

                <button
                  className="h-11 shrink-0 cursor-pointer rounded-xl bg-forest-green px-5 text-base text-white hover:bg-primary-text-green sm:h-12 sm:px-3.5 sm:text-[1.1rem]"
                  onClick={() => setSearchTerm(searchInput)}
                >
                  Search
                </button>
              </div>
            </div>

            {searchTerm?.trim() !== "" ? (
              <>
                <SearchSpecies
                  searchQueryString={searchTerm
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean)
                    .join(" ")}
                />
              </>
            ) : (
              <>
                <div className="mt-4 w-full text-center">
                  <h2 className="text-forest-green font-family-normal text-xl md:text-2xl inline font-semibold">
                    Explore By Category
                  </h2>
                  <div className="grid grid-cols-3 gap-4 w-6/7 md:w-4/5 mx-auto mt-4">
                    <div
                      onClick={() => {
                        handleFetchByCategory(359);
                      }}
                      className="bg-white border border-olive-200 hover:cursor-pointer hover:bg-light-green-theme hover:shadow-2xl rounded-2xl shadow-sm shadow-olive-200/75 py-3 flex flex-col justify-center gap-x-2 items-center"
                    >
                      <img
                        src={mammalLogo}
                        alt="Mammals Category"
                        className="w-11 h-11"
                      />
                      <p className="inline text-[clamp(0.8rem,2.4vw,1.25rem)] leading-tight text-center px-1 text-primary-text-green font-fancy">
                        Mammals
                      </p>
                    </div>
                    <div
                      onClick={() => {
                        handleFetchByCategory(212);
                      }}
                      className="bg-white hover:cursor-pointer hover:bg-light-green-theme hover:shadow-2xl border border-olive-200 rounded-2xl shadow-sm shadow-olive-200/75 py-3 flex flex-col justify-center gap-x-2 items-center"
                    >
                      <img
                        src={birdsLogo}
                        alt="Birds Category"
                        className="w-11 h-11"
                      />
                      <p className="inline text-[clamp(0.8rem,2.4vw,1.25rem)] leading-tight text-center px-1 text-primary-text-green font-fancy">
                        Birds
                      </p>
                    </div>
                    <div
                      onClick={() => {
                        handleFetchByCategory(3596);
                      }}
                      className="bg-white hover:cursor-pointer hover:bg-light-green-theme hover:shadow-2xl border border-olive-200 rounded-2xl shadow-sm shadow-olive-200/75 py-3 flex flex-col justify-center gap-x-2 items-center"
                    >
                      <img
                        src={reptilesLogo}
                        alt="Reptiles Category"
                        className="w-11 h-11"
                      />
                      <p className="inline text-[clamp(0.8rem,2.4vw,1.25rem)] leading-tight text-center px-1 text-primary-text-green font-fancy">
                        Reptiles
                      </p>
                    </div>
                    <div
                      onClick={() => {
                        handleFetchByCategory(131);
                      }}
                      className="bg-white hover:cursor-pointer hover:bg-light-green-theme hover:shadow-2xl border border-olive-200 rounded-2xl shadow-sm shadow-olive-200/75 py-3 flex flex-col justify-center gap-x-2 items-center"
                    >
                      <img
                        src={amphibians}
                        alt="Amphibians Category"
                        className="w-11 h-11"
                      />
                      <p className="inline text-[clamp(0.8rem,2.4vw,1.25rem)] leading-tight text-center px-1 text-primary-text-green font-fancy">
                        Amphibians
                      </p>
                    </div>
                    <div
                      onClick={() => {
                        handleFetchByCategory(6);
                      }}
                      className="bg-white hover:cursor-pointer hover:bg-light-green-theme hover:shadow-2xl border border-olive-200 rounded-2xl shadow-sm shadow-olive-200/75 py-3 flex flex-col justify-center gap-x-2 items-center"
                    >
                      <img
                        src={plantaeLogo}
                        alt="Aquatic Category"
                        className="w-11 h-11"
                      />
                      <p className="inline text-[clamp(0.8rem,2.4vw,1.25rem)] leading-tight text-center px-1 text-primary-text-green font-fancy">
                        Plants and Trees
                      </p>
                    </div>
                    <div
                      onClick={() => {
                        handleFetchByCategory(216);
                      }}
                      className="bg-white hover:cursor-pointer hover:bg-light-green-theme hover:shadow-2xl border border-olive-200 rounded-2xl shadow-sm shadow-olive-200/75 py-3 flex flex-col justify-center gap-x-2 items-center"
                    >
                      <img
                        src={insectsLogo}
                        alt="Insects Category"
                        className="w-11 h-11"
                      />
                      <p className="inline text-[clamp(0.8rem,2.4vw,1.25rem)] leading-tight text-center px-1 text-primary-text-green font-fancy">
                        Insects & Invertebrates
                      </p>
                    </div>
                    <div
                      onClick={() => {
                        handleFetchByCategory(1000);
                      }}
                      className="bg-white hover:cursor-pointer hover:bg-light-green-theme hover:shadow-2xl border border-olive-200 rounded-2xl shadow-sm shadow-olive-200/75 py-3 flex flex-col justify-center gap-x-2 items-center col-start-2 col-end-3"
                    >
                      <img
                        src={aquatic}
                        alt="Aquatic Category"
                        className="w-11 h-11"
                      />
                      <p className="inline text-[clamp(0.8rem,2.4vw,1.25rem)] leading-tight text-center px-1 text-primary-text-green font-fancy">
                        Aquatic Life
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-9">
                  <h3 className="text-forest-green font-family-normal text-xl md:text-2xl text-center  font-semibold ">
                    Featured Species
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full gap-7 px-4 mt-4 mb-6">
                    {speciesData.map((species, index) => {
                      return (
                        <SpeciesCard
                          speciesObj={species}
                          key={species.usageKey ? species.usageKey : index}
                          speciesKey={
                            species.usageKey ? species.usageKey : index
                          }
                          image={imagesData[index]}
                          imgAttribution={featuredSpecies[index].attribution}
                          common_name={vernacularNames[index]}
                        />
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      );
    } else {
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
  }
}
