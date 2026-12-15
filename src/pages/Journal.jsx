import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Journal({ speciesList, setJournalList }) {
  const navigate = useNavigate();
  const [speciesToRemove, setSpeciesToRemove] = useState(null);

  function askToRemove(speciesObj) {
    setSpeciesToRemove(speciesObj);
  }

  function cancelRemove() {
    setSpeciesToRemove(null);
  }

  function confirmRemove() {
    if (!speciesToRemove) return;
    const newSpeciesList = speciesList.filter(
      (speciesObj) => speciesObj.taxonKey !== speciesToRemove.taxonKey,
    );
    localStorage.setItem("bioquest-journal", JSON.stringify(newSpeciesList));
    setJournalList(newSpeciesList);
    setSpeciesToRemove(null);
  }

  return (
    <>
      {speciesList.length > 0 ? (
        <>
          <div className="justify-self-start mb-auto">
            <h1 className="text-primary-text-green font-semibold text-lg sm:text-2xl lg:text-3xl pt-5 pb-2 text-center">
              Species Added to Journal
            </h1>
            <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-6 m-6">
              {speciesList.map((speciesObj) => {
                return (
                  <div
                    className="aspect-8/9 sm:aspect-5/6 flex flex-col overflow-hidden justify-between bg-white border-2 border-stone-200 rounded-2xl shadow-xl"
                    key={speciesObj.taxonKey}
                  >
                    <div
                      className="w-full h-[60%] sm:h-[58%] rounded-t-xl relative"
                      style={{
                        backgroundImage: `url(${speciesObj?.heroImage?.image})`,
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "50% 50%",
                      }}
                    >
                      <div
                        className="absolute right-2 top-2 bg-white cursor-pointer rounded-full w-6 h-6 flex items-center justify-center"
                        onClick={() => askToRemove(speciesObj)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="3"
                          className="size-3 md:size-5 text-red-600 stroke-red-600 "
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18 18 6M6 6l12 12"
                          />
                        </svg>
                      </div>
                    </div>

                    <div className="text-center px-2 py-2">
                      <p className="text-primary-text-green/92 text-base sm:text-lg md:text-2xl font-fancy font-semibold">
                        {speciesObj?.vernacularName[0].toUpperCase() +
                          speciesObj?.vernacularName.slice(1)}
                      </p>
                      <p className="text-stone-500 italic text-xs sm:text-sm md:text-base">
                        {speciesObj?.canonicalName}
                      </p>
                    </div>

                    <button
                      className="bg-primary-text-green text-white py-1 text-xs md:text-base cursor-pointer hover:font-semibold hover:text-primary-text-green hover:bg-light-green-theme"
                      onClick={() =>
                        navigate(`/species/${speciesObj.taxonKey}`, {
                          state: {
                            image: speciesObj.heroImage.image,
                            attribution: speciesObj.heroImage.attribution,
                            category: "",
                          },
                        })
                      }
                    >
                      View Details
                    </button>
                  </div>
                );
              })}
            </section>
          </div>

          {speciesToRemove && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div
                className="absolute inset-0 bg-black/60"
                onClick={cancelRemove}
              />
              <div className="relative bg-light-green-theme border border-primary-text-green rounded-2xl px-7 py-7 w-full max-w-md shadow-2xl text-center">
                <p className="text-primary-text-green text-lg md:text-2xl font-bold font-fancy">
                  Remove from Journal?
                </p>
                <p className="text-stone-600 text-sm md:text-base mt-2">
                  Are you sure you want to remove{" "}
                  <span className="font-semibold text-primary-text-green">
                    {speciesToRemove.vernacularName[0].toUpperCase() +
                      speciesToRemove.vernacularName.slice(1)}
                  </span>{" "}
                  from your Journal?
                </p>
                <div className="flex gap-3 justify-center mt-5">
                  <button
                    onClick={cancelRemove}
                    className="px-4 py-2 rounded-xl border-2 border-primary-text-green text-primary-text-green font-semibold text-sm bg-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmRemove}
                    className="px-4 py-2 rounded-xl bg-red-600 text-white font-semibold text-sm cursor-pointer"
                  >
                    Yes, Remove
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="h-screen flex flex-col justify-center items-center">
          <h1 className="text-lg md:text-4xl text-zinc-900 font-semibold">
            No Species Added to Journal yet.
          </h1>
          <p className="text-zinc-600 text-sm md:text-2xl pt-6">
            <Link to="/explore" className="text-primary-text-green">
              Explore
            </Link>{" "}
            Species to Add to Journal
          </p>
        </div>
      )}
    </>
  );
}

export default Journal;
