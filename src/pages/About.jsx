import { Link } from "react-router-dom";

export default function About() {
  const categories = [
    "Mammals",
    "Birds",
    "Insects and Invertebrates",
    "Aquatic Life",
    "Plants and Trees",
    "Amphibians",
    "Reptiles",
  ];

  const features = [
    {
      number: "01",
      title: "Explore by Category",
      text: "Explore species through seven living-world categories, with up to 2000 species available per category.",
    },
    {
      number: "02",
      title: "Search Species",
      text: "Search any species by its common name or scientific name and discover relevant results quickly.",
    },
    {
      number: "03",
      title: "View Species Details",
      text: "Open a species to learn about its taxonomy, ecology, habitat, conservation status, occurrence, and key attributes.",
    },
    {
      number: "04",
      title: "Add to Journal",
      text: "Save species you discover in your personal journal and revisit your favourite findings anytime.",
    },
  ];

  const resources = [
    {
      name: "GBIF Species and Taxon APIs",
      usedFor: "Explore Page and Details Page",
      text: "Used for building species cards from higher taxon keys, taxonomic information, ecological information, habitat, extinct status, category, and occurrence countries list.",
      link: "https://www.gbif.org/developer/species",
    },
    {
      name: "GBIF Map API",
      usedFor: "Occurrence Map",
      text: "Used for constructing the species occurrence map shown on the Details page.",
      link: "https://www.gbif.org/developer/maps",
    },
    {
      name: "IUCN Red List API",
      usedFor: "Conservation Status",
      text: "Used for showing IUCN conservation status of species wherever assessment data is available.",
      link: "https://api.iucnredlist.org/",
    },
    {
      name: "Wiki" + "pedia API",
      usedFor: "Species Introduction",
      text: "Used for fetching the first introductory paragraph about a species on the Details page.",
      link: "https://en.wikipedia.org/api/rest_v1/",
    },
    {
      name: "Wikidata API",
      usedFor: "Key Attributes",
      text: "Used for fetching structured key attributes and useful facts connected with a species.",
      link: "https://www.wikidata.org/w/api.php",
    },
    {
      name: "iNaturalist API",
      usedFor: "Species Images",
      text: "Primary source for species images and photos, along with image attribution wherever available.",
      link: "https://api.inaturalist.org/v1/docs/",
    },
    {
      name: "Wiki" + "media Commons API",
      usedFor: "Image Fallback",
      text: "Used as fallback image source when a suitable species image is not available from iNaturalist.",
      link: "https://commons.wikimedia.org/w/api.php",
    },
    {
      name: "Static Placeholder Images",
      usedFor: "Final Image Fallback",
      text: "Used when no suitable species image is available from external sources, so every card still looks complete.",
      link: "",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 text-zinc-950 sm:px-6 md:py-10">
      <section className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white px-5 py-10 text-center shadow-sm sm:px-8 md:py-14">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-primary" />

        <p className="mx-auto w-fit rounded-full bg-light-green-theme/60 px-4 py-1.5 font-fancy text-xs font-semibold tracking-[0.24em] text-primary-text-green uppercase">
          About BioQuest
        </p>

        <h1 className="mx-auto mt-5 max-w-2xl font-title text-3xl leading-tight text-zinc-900 sm:text-4xl md:text-5xl">
          Explore the{" "}
          <span className="text-primary-text-green">living world</span>, one
          species at a time.
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          BioQuest is a biodiversity discovery web app that lets you explore
          species by categories, search by common or scientific name, view
          detailed species information, and save discoveries in your journal.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/explore"
            className="w-full rounded-full bg-primary-text-green px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-green sm:w-auto"
          >
            Start Exploring
          </Link>

          <Link
            to="/"
            className="w-full rounded-full border border-zinc-300 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 sm:w-auto"
          >
            Back to Home
          </Link>
        </div>
      </section>

      <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-5 text-center shadow-sm">
          <p className="font-title text-3xl text-primary-text-green">7</p>
          <p className="mt-1 text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Species Categories
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-5 text-center shadow-sm">
          <p className="font-title text-3xl text-primary-text-green">2000</p>
          <p className="mt-1 text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Species Per Category
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-5 text-center shadow-sm">
          <p className="font-title text-2xl text-primary-text-green sm:text-3xl">
            Search
          </p>
          <p className="mt-1 text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Common or Scientific
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-5 text-center shadow-sm">
          <p className="font-title text-2xl text-primary-text-green sm:text-3xl">
            Journal
          </p>
          <p className="mt-1 text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Save Discoveries
          </p>
        </div>
      </section>

      <section className="mt-12 text-center">
        <p className="font-fancy text-xs font-semibold tracking-[0.24em] text-primary-text-green uppercase">
          Explore Categories
        </p>

        <h2 className="mt-2 font-title text-2xl text-zinc-900 md:text-3xl">
          Seven paths into biodiversity
        </h2>

        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
          Each category opens a focused collection of species, helping you
          explore up to 2000 species per category in a simple visual way.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-zinc-200 bg-white px-4 py-2 font-fancy text-sm font-medium text-zinc-700 shadow-sm transition hover:border-light-green-theme hover:bg-light-green-theme/50 hover:text-primary-text-green"
            >
              {category}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="text-center">
          <p className="font-fancy text-xs font-semibold tracking-[0.24em] text-primary-text-green uppercase">
            What BioQuest Lets You Do
          </p>

          <h2 className="mt-2 font-title text-2xl text-zinc-900 md:text-3xl">
            Discover, learn, and save
          </h2>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-light-green-theme hover:shadow-md"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-green-theme/70 font-fancy text-xs font-bold text-primary-text-green">
                {feature.number}
              </span>

              <h3 className="mt-3 font-fancy text-base font-semibold text-zinc-900">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl border border-zinc-200 bg-white px-5 py-8 shadow-sm sm:px-7 md:py-10">
        <div className="text-center">
          <p className="font-fancy text-xs font-semibold tracking-[0.24em] text-primary-text-green uppercase">
            Resources and Open APIs
          </p>

          <h2 className="mt-2 font-title text-2xl text-zinc-900 md:text-3xl">
            Powered by open biodiversity data
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
            BioQuest is built using open resources and public APIs for species
            data, taxonomy, occurrence information, conservation status,
            introductions, key attributes, and images.
          </p>
        </div>

        <div className="mt-7 grid gap-3 md:grid-cols-2">
          {resources.map((resource) => (
            <article
              key={resource.name}
              className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-zinc-50 p-5 transition hover:border-light-green-theme hover:bg-white"
            >
              <p className="font-fancy text-xs font-semibold tracking-[0.16em] text-primary-text-green uppercase">
                {resource.usedFor}
              </p>

              <h3 className="mt-1.5 text-base font-semibold text-zinc-900">
                {resource.name}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                {resource.text}
              </p>

              {resource.link ? (
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 w-fit text-sm font-semibold text-primary-text-green underline-offset-4 transition hover:underline"
                >
                  Visit Resource →
                </a>
              ) : (
                <span className="mt-4 w-fit rounded-full bg-light-green-theme/60 px-3 py-1 text-xs font-semibold text-primary-text-green">
                  Built into BioQuest
                </span>
              )}
            </article>
          ))}
        </div>

        <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-relaxed text-zinc-500 sm:text-sm">
          Species data and images belong to their respective sources and
          contributors. BioQuest displays attribution wherever available and
          uses open resources respectfully for learning and discovery.
        </p>
      </section>

      <section className="mt-10 rounded-3xl border border-light-green-theme bg-light-green-theme/40 px-5 py-10 text-center sm:px-8">
        <h2 className="mx-auto max-w-xl font-title text-2xl leading-tight text-primary-text-green md:text-3xl">
          Your next discovery is waiting in the wild.
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-700">
          Search a species, explore a category, open its details, and add it to
          your journal.
        </p>

        <Link
          to="/explore"
          className="mt-6 inline-block w-full rounded-full bg-primary-text-green px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-green sm:w-auto"
        >
          Explore Species
        </Link>
      </section>
    </main>
  );
}
