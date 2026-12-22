import { useNavigate } from "react-router-dom";

export default function SpeciesCard({
  speciesObj,
  speciesKey,
  image,
  speciesClass,
  imgAttribution,
  common_name,
}) {
  const navigate = useNavigate();

  // console.log(image);

  function Capitalize(str) {
    if (!str) return "";
    return str[0].toUpperCase() + str.slice(1);
  }

  const animal_name = Capitalize(common_name);

  console.log({
    image,
    imgAttribution,
    imageIsString: typeof image === "string",
    attributionType: typeof imgAttribution,
  });

  if (!speciesObj || speciesObj === "not found") {
    return <></>;
  } else {
    return (
      <>
        <div className="bg-white rounded-3xl sm:rounded-4xl shadow-zin-200 border border-gray-200 overflow-hidden shadow-xl h-full pb-2 flex flex-col justify-start">
          {/* Responsive image height */}
          <div className="w-full rounded-t-3xl overflow-hidden sm:rounded-t-4xl h-44 sm:h-52 flex-shrink-0 ">
            <div
              style={{
                backgroundImage: `url(${image})`,
                backgroundPosition: "50% 48%",
                backgroundSize: "cover",
              }}
              className="hover:scale-110 w-full rounded-t-3xl sm:rounded-t-4xl h-44 sm:h-54 transition-transform duration-[700ms] ease-in-out"
            ></div>
          </div>

          {/* Responsive padding */}
          <div className="py-1 px-3 sm:py-2 sm:px-5 flex flex-col flex-1 justify-start">
            {speciesObj.class ? (
              <div className="bg-green-200 px-2.5 py-0.5 w-fit rounded-full text-[11px] sm:text-xs font-semibold font-sans text-green-950">
                {speciesObj.class}
              </div>
            ) : (
              <></>
            )}

            <div>
              {/* Fluid font size for title using clamp */}
              <h2 className="text-green-900 text-[clamp(1rem,2vw,1.5rem)] font-semibold pt-1 pb-0.5 leading-snug">
                {animal_name}
              </h2>
              {/* Fluid font size for scientific name */}
              <p className="text-zinc-600 italic font-normal text-[clamp(0.85rem,1.5vw,1rem)] pb-1">
                {speciesObj.canonicalName}
              </p>
            </div>

            <hr className="border-green-200 my-1.5" />

            <div className="flex flex-col flex-1 mb-2 mt-auto">
              <div className="flex flex-row justify-between items-center text-xs sm:text-sm font-family-normal gap-1">
                {/* Family block */}
                <div className="flex flex-row items-center gap-1.5 sm:gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 sm:size-6 stroke-green-900 flex-shrink-0"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                    />
                  </svg>
                  <div>
                    <div className="text-[10px] sm:text-xs text-zinc-500 tracking-wider">
                      FAMILY
                    </div>
                    <div className="text-green-950 text-xs sm:text-[13px] font-medium truncate max-w-[80px] sm:max-w-[100px]">
                      {speciesObj.family || "Unknown"}
                    </div>
                  </div>
                </div>

                {/* Kingdom block */}
                <div className="flex flex-row items-center gap-1.5 sm:gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 sm:size-6 stroke-green-900 flex-shrink-0"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 0 0-8.862 12.872M12.75 3.031a9 9 0 0 1 6.69 14.036m0 0-.177-.529A2.25 2.25 0 0 0 17.128 15H16.5l-.324-.324a1.453 1.453 0 0 0-2.328.377l-.036.073a1.586 1.586 0 0 1-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 0 1-5.276 3.67m0 0a9 9 0 0 1-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25"
                    />
                  </svg>
                  <div>
                    <div className="text-[10px] sm:text-xs text-zinc-500 tracking-wider">
                      KINGDOM
                    </div>
                    <div className="text-green-950 text-xs sm:text-[13px] font-medium truncate max-w-[80px] sm:max-w-[100px]">
                      {speciesObj.kingdom || "Unknown"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="w-full py-[6px] bg-green-900 hover:bg-green-950 text-white rounded-2xl sm:rounded-3xl cursor-pointer mt-auto font-medium text-sm sm:text-base transition-colors"
              onClick={() => {
                navigate(`/species/${speciesKey}`, {
                  state: {
                    image:
                      typeof image === "string" &&
                      (image.startsWith("https") || image.includes("assets"))
                        ? image
                        : "placeholder",

                    attribution: imgAttribution,
                    category: speciesClass,
                  },
                });
              }}
            >
              View Details{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-4 inline"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </>
    );
  }
}
