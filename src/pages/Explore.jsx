import { useEffect, useState } from "react";

// import { SearchSpecies } from "../services/fetchData";

import SpeciesCard from "./SpeciesCard";

// import { GetImage } from "../services/fetchData";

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

import { useNavigate } from "react-router-dom";

export default function Explore() {
  const [speciesData, setSpeciesData] = useState([]);
  const [imagesData, setImagesData] = useState([]);
  const [vernacularNames, setVernacularNames] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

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

  console.log(searchTerm);

  if (searchTerm !== "") {
    return (
      <>
        <div className="mt-4 pt-2 text-center justify-start">
          <h1 className="text-forest-green text-3xl md:text-4xl font-semibold font-family-normal">
            Explore the Living World.
          </h1>
          <p className="text-primary-text-green font-family-normal-normal text-[1rem] py-1">
            From the tiniest organisms to Earth's most magnificent wildlife,
            discover the incredible diversity of life on our planet.
          </p>
        </div>
        <div className="flex justify-center items-center gap-2 w-5/6 md:w-3/4 lg:w-1/2 h-fit relative mx-auto my-4 justify-start mb-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="absolute left-2 top-3 size-5 stroke-2 stroke-zinc-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>

          <input
            type="search"
            name="search-species"
            value={searchInput}
            id="search-species"
            className="bg-white w-full text-[1.1rem] border-zinc-300 border pl-[40px] py-2.5 rounded-xl placeholder-zinc-400 focus:border-1 focus:outline-1 focus:outline-zinc-300"
            placeholder="Search species by common or scientific name..."
            onChange={(e) => setSearchInput(e.target.value)}
          />

          <button
            className="bg-forest-green text-white px-3.5 py-2.5 text-[1.1rem] rounded-xl cursor-pointer hover:bg-primary-text-green"
            onClick={() => setSearchTerm(searchInput)}
          >
            Search
          </button>
        </div>
        <SearchSpecies searchQueryString={searchTerm} loadOffset={0} />
      </>
    );
  }

  {
    if (
      speciesData.length === featuredSpecies.length &&
      vernacularNames.length === featuredSpecies.length
    ) {
      return (
        <>
          <div className="px-6">
            <div className="mt-4 pt-2 text-center">
              <h1 className="text-forest-green text-3xl md:text-4xl font-semibold font-family-normal">
                Explore the Living World.
              </h1>
              <p className="text-primary-text-green font-family-normal-normal text-[1rem] py-1">
                From the tiniest organisms to Earth's most magnificent wildlife,
                discover the incredible diversity of life on our planet.
              </p>
            </div>

            <div className="flex justify-center items-center gap-2 w-5/6 md:w-3/4 lg:w-1/2 h-fit relative mx-auto my-4 ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="absolute left-2 top-3 size-5 stroke-2 stroke-zinc-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>

              <input
                type="search"
                name="search-species"
                value={searchInput}
                id="search-species"
                className="bg-white w-full text-[1.1rem] border-zinc-300 border pl-[40px] py-2.5 rounded-xl placeholder-zinc-400 focus:border-1 focus:outline-1 focus:outline-zinc-300"
                placeholder="Search species by common or scientific name..."
                onChange={(e) => setSearchInput(e.target.value)}
              />

              <button
                className="bg-forest-green text-white px-3.5 py-2.5 text-[1.1rem] rounded-xl cursor-pointer hover:bg-primary-text-green"
                onClick={() => setSearchTerm(searchInput)}
              >
                Search
              </button>
            </div>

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
              <div className="grid grid-cols-2 lg:grid-cols-4 w-full gap-7 px-4 mt-4 mb-6">
                {speciesData.map((species, index) => {
                  return (
                    <SpeciesCard
                      speciesObj={species}
                      key={species.usageKey ? species.usageKey : index}
                      speciesKey={species.usageKey ? species.usageKey : index}
                      image={imagesData[index]}
                      imgAttribution={featuredSpecies[index].attribution}
                      common_name={vernacularNames[index]}
                    />
                  );
                })}
              </div>
            </div>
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
