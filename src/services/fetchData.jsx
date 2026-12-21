export async function SearchSpecies(q, rank, status, limit, offset) {
  let fetchedData;

  if (q) {
    fetchedData = await fetch(
      `https://api.gbif.org/v1/species/search?q=${encodeURIComponent(q)}&rank=${rank}&status=${status}&limit=${limit}&offset=${offset}`,
    );
  } else {
    fetchedData = await fetch(
      `https://api.gbif.org/v1/species/search?rank=${rank}&status=${status}&limit=${limit}&offset=${offset}`,
    );
  }

  if (fetchedData.ok) {
    const data = await fetchedData.json();
    return data;
  } else {
    throw new Error("Data could not be loaded");
  }
}

export async function SearchSpeciesByName(canonical_name) {
  const speciesResult = await fetch(
    `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(canonical_name)}`,
  );
  if (speciesResult.ok) {
    const speciesJsonDataResult = await speciesResult.json();
    return speciesJsonDataResult;
  } else {
    throw new Error("Data could not be loaded");
  }
}

export async function GetVernacularName(speciesKey) {
  const speciesRecord = await fetch(
    `https://api.gbif.org/v1/species/${speciesKey}`,
  );
  if (speciesRecord.ok) {
    const jsonRes = await speciesRecord.json();
    if (jsonRes.vernacularName) {
      return jsonRes.vernacularName;
    } else {
      return "species not found";
    }
  } else {
    throw new Error("Data could not be loaded");
  }
}

export async function GetImage(canonical_name) {
  let imageData = await fetch(
    `https://api.inaturalist.org/v1/observations?taxon_name=${encodeURIComponent(canonical_name)}&photos=true&per_page=5`,
  );

  if (imageData.ok) {
    const imagesJSON = await imageData.json();
    return imagesJSON;
  } else {
    throw new Error("Data could not be loaded");
  }
}

export async function FetchByTaxonGroup(highertaxon_key, offset = 0) {
  const safeOffset = Math.max(0, Number(offset) || 0);
  const response = await fetch(
    `https://api.gbif.org/v1/species/search?datasetKey=d7dddbf4-2cf0-4f39-9b2a-bb099caae36c&rank=SPECIES&highertaxon_key=${highertaxon_key}&status=ACCEPTED&limit=5&offset=${safeOffset}`,
  );

  if (!response.ok) {
    throw new Error("Data could not be loaded");
  }

  return await response.json();
}

export async function FetchSpeciesByKey(key, signal) {
  const speciesData = await fetch(
    `https://api.gbif.org/v1/species/${key}`,
    signal,
  );

  if (speciesData.ok) {
    return await speciesData.json();
  } else {
    throw new Error("Data could not be loaded");
  }
}

export async function GetSpeciesProfiles(usageKey) {
  const speciesProfilesRes = await fetch(
    `https://api.gbif.org/v1/species/${usageKey}/speciesProfiles?offset=0&limit=10`,
  );

  if (speciesProfilesRes.ok) {
    const speciesProfileData = await speciesProfilesRes.json();
    return speciesProfileData;
  } else {
    throw new Error("Data could not be loaded");
  }
}
export async function GetIUCNRedListCategory(usageKey) {
  const responseData = await fetch(
    `https://api.gbif.org/v1/species/${usageKey}/iucnRedListCategory`,
  );

  if (responseData.ok) {
    return await responseData.json();
  } else {
    throw new Error("Data could not be loaded");
  }
}
export async function GetSpeciesDescriptions(usageKey) {
  const speciesDescriptions = await fetch(
    `https://api.gbif.org/v1/species/${usageKey}/descriptions?offset=0&limit=20`,
  );

  if (speciesDescriptions.ok) {
    return await speciesDescriptions.json();
  } else {
    throw new Error("Data could not be loaded");
  }
}

export async function GetEOLSpeciesDescription(scientific_name, signalObj) {
  const search_API_Res = await fetch(
    `https://eol.org/api/search/1.0.json?q=${encodeURIComponent(scientific_name)}&page=1`,
    signalObj,
  );

  console.log("GetEOLSpeciesDescription called ...");
  console.log(scientific_name.toLowerCase().trim());

  if (search_API_Res.ok) {
    const API_Res_JSON = await search_API_Res.json();
    console.log("res ok");

    let results = API_Res_JSON.results;

    const speciesObjArr = results.filter(
      (obj) =>
        obj.title.toLowerCase().trim() === scientific_name.toLowerCase().trim(),
    );

    console.log(speciesObjArr);

    let indx = 0;
    let summary = "";
    if (speciesObjArr.length > 0) {
      do {
        let speciesObj = speciesObjArr[indx];

        console.log(speciesObj);

        let pageID;

        if (speciesObj) {
          let pagesLink = speciesObj.link;
          let pagesArr = pagesLink.split("/");
          pageID = pagesArr[pagesArr?.length - 1];

          console.log(pageID);
        }

        const briefSummaryRes = await fetch(
          `https://eol.org/api/pages/${pageID}/brief_summary.json`,
          signalObj,
        );

        indx++;

        if (briefSummaryRes.ok) {
          summary = await briefSummaryRes.json();

          summary = summary.brief_summary;
        }
      } while (indx < speciesObjArr.length);
      if (!summary.endsWith("is a species of ."))
        return { key: "-100", summaryDesc: summary };
    }
  } else {
    throw new Error("Error fetching data");
  }
}

export async function GetSpeciesSummaryWikipedia(species_name, signalObj) {
  const wikipediaSearchRes = await fetch(
    `https://en.wikipedia.org/w/rest.php/v1/search/page?q=${encodeURIComponent(species_name)}&limit=5`,
    signalObj,
  );

  if (wikipediaSearchRes.ok) {
    let resultJSON = await wikipediaSearchRes.json();

    resultJSON = resultJSON.pages;

    const objRes = resultJSON.find((obj) =>
      obj.title.toLowerCase().includes(species_name.toLowerCase()),
    );

    if (objRes) {
      let pageId = objRes.id;
      let titleFound = objRes.title;
      let key = objRes.key || "no-key";

      if (titleFound) {
        const summaryRes = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&titles=${encodeURIComponent(titleFound)}&format=json&origin=*`,
          signalObj,
        );

        if (summaryRes.ok) {
          let summaryDesc = await summaryRes.json();
          summaryDesc = summaryDesc?.query?.pages?.[pageId]?.extract;

          return { key, summaryDesc };
        }
      } else {
        return "";
      }
    }

    return "";
  } else {
    throw new Error("Error occurred");
  }
}

export async function FetchWikidataAttributes(scientificName, commonName) {
  const qRes = await fetch(
    `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(scientificName)}&language=en&uselang=en&type=item&format=json`,
  );

  if (qRes.ok) {
    let Qid = await qRes.json();

    Qid = Qid.search.find(
      (obj) =>
        obj?.label?.toLowerCase() === commonName.toLowerCase() ||
        obj?.match?.text?.toLowerCase() === scientificName.toLowerCase(),
    );

    if (Qid) {
      const finalTaxaAttributesArray = await FetchWikidataSpeciesData(Qid.id);
      return finalTaxaAttributesArray;
    } else {
      return "";
    }
  } else {
    throw new Error("Data could not be fetched");
  }
}

async function FetchWikidataSpeciesData(QId) {
  const query1 = `
SELECT ?propertyLabel ?amount ?unitLabel ?roleLabel ?sexLabel
WHERE {
  VALUES ?property {
    wd:P2067
    wd:P2043
    wd:P2048
  }

  ?property wikibase:claim ?claim ;
            wikibase:statementValue ?statementValue ;
            rdfs:label ?propertyLabel .

  FILTER(LANG(?propertyLabel) = "en")

  wd:${QId} ?claim ?statement .

  ?statement ?statementValue ?valueNode .

  ?valueNode wikibase:quantityAmount ?amount ;
             wikibase:quantityUnit ?unit .

  OPTIONAL {
    ?statement pq:P3831 ?role.
  }

  OPTIONAL {
    ?statement pq:P21 ?sex.
  }

  SERVICE wikibase:label {
    bd:serviceParam wikibase:language "en".
    ?unit rdfs:label ?unitLabel.
    ?role rdfs:label ?roleLabel.
    ?sex rdfs:label ?sexLabel.
  }
}
`;

  const searchParams1 = new URLSearchParams({
    query: query1,
    format: "json",
  });

  const query2 = `
 SELECT DISTINCT ?lifespan ?unitLabel ?dietLabel ?habitatLabel
WHERE {

  OPTIONAL {
    wd:${QId} p:P2250 ?lifespanStatement.

    ?lifespanStatement psv:P2250 ?lifespanQuantity.

    ?lifespanQuantity
        wikibase:quantityAmount ?lifespan;
        wikibase:quantityUnit ?unit.

    FILTER(?unit != wd:Q199)
  }

  OPTIONAL {
    wd:${QId} wdt:P1034 ?diet.
  }

  OPTIONAL {
    wd:${QId} wdt:P2974 ?habitat.
  }

  SERVICE wikibase:label {
    bd:serviceParam wikibase:language "en".
  }
}
`;

  const searchParams2 = new URLSearchParams({
    query: query2,
    format: "json",
  });

  const [response1, response2] = await Promise.allSettled([
    fetch(`https://query.wikidata.org/sparql?${searchParams1}`),
    fetch(`https://query.wikidata.org/sparql?${searchParams2}`),
  ]);

  let data1 = null;
  let data2 = null;

  if (response1.status === "fulfilled" && response1.value.ok) {
    data1 = await response1.value.json();
  }

  if (response2.status === "fulfilled" && response2.value.ok) {
    data2 = await response2.value.json();
  }

  let data1Arr = [];

  if (data1 != null) {
    data1Arr = data1.results.bindings.map((obj) => {
      if (obj.amount.value && obj.unitLabel.value) {
        let sentence = "";

        if (obj.roleLabel?.value) {
          sentence = `${obj.roleLabel.value} ${obj?.sexLabel ? obj?.sexLabel?.value?.split(" ")[0] : ""}: ${obj.amount.value} ${obj.unitLabel.value}`;
        } else {
          let prop = "";

          if (obj.propertyLabel.value === "mass") {
            prop = "weight";
          } else {
            prop = obj.propertyLabel.value;
          }
          sentence = `Average ${prop} ${obj?.sexLabel ? obj?.sexLabel?.value?.split(" ")[0] : ""}: ${obj.amount.value} ${obj.unitLabel.value}`;
        }

        return sentence;
      } else {
        return "";
      }
    });

    data1Arr = new Set(data1Arr);

    data1Arr = Array.from(data1Arr);
  }

  let dataArr2 = [];

  if (data2 !== null) {
    let dataArr2Length = data2.results.bindings.length;
    if (dataArr2Length > 0) {
      let firstObj = data2.results.bindings[0];

      if (firstObj.lifespan && firstObj.unitLabel) {
        dataArr2.push(
          `Average Lifespan: ${firstObj.lifespan.value} ${firstObj.unitLabel.value}`,
        );
      }

      if (firstObj.dietLabel) {
        dataArr2.push(`Diet: ${firstObj.dietLabel.value}`);
      }

      if (firstObj.habitatLabel) {
        dataArr2.push(`Habitat: ${firstObj.habitatLabel.value}`);
      }
    }
  }

  let finalDataArray = [].concat(data1Arr, dataArr2);

  return finalDataArray;
}

export async function FetchOccurenceInCoutries(taxonKey) {
  const responseObj = await fetch(
    `https://api.gbif.org/v1/occurrence/search?taxonKey=${taxonKey}&facet=country&facetLimit=300&facetMincount=21&limit=0`,
  );

  if (responseObj.ok) {
    const resData = await responseObj.json();

    if (resData.facets) {
      const facetsArr = resData.facets[0].counts;

      const countryCodesArr = facetsArr.map((obj) => obj.name);

      const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

      const countryNamesArr = countryCodesArr.map((codeStr) =>
        countryNames.of(codeStr),
      );

      return countryNamesArr;
    } else {
      return new Error("Error with Result");
    }
  }
  return new Error("Error loading data");
}

export async function FetchTaxonInformation(taxonKey) {
  const response = await fetch(
    `https://api.gbif.org/v2/taxon/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c/${taxonKey}/info`,
  );

  if (response.ok) {
    const taxonDataJson = await response.json();

    if (taxonDataJson.measurementOrFacts) {
      const measurementOrFacts = taxonDataJson.measurementOrFacts;

      const biology_ecology =
        measurementOrFacts.find(
          (obj) => obj.measurementType === "biology_ecology",
        ) || undefined;
      const activity =
        measurementOrFacts.find((obj) => obj?.measurementType === "activity") ||
        undefined;
      const breeding =
        measurementOrFacts.find((obj) => obj?.measurementType === "breeding") ||
        undefined;
      const description =
        measurementOrFacts.find(
          (obj) => obj?.measurementType === "description",
        ) || undefined;
      const food_feeding =
        measurementOrFacts.find(
          (obj) => obj?.measurementType === "food_feeding",
        ).measurementType || undefined;

      return { biology_ecology, activity, breeding, description, food_feeding };
    } else {
      return null;
    }
  } else {
    return new Error("Response could not be loaded");
  }
}

export async function SearchSpeciesGBIF(qstring, limit, offset, nameType) {
  const resObj = await fetch(
    `https://api.gbif.org/v2/taxon/search/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c?&taxonomicStatus=ACCEPTED&searchType=STANDARD&searchContent=${nameType}&sortBy=RELEVANCE&q=${encodeURIComponent(qstring)}&limit=${limit}&offset=${offset}`,
  );

  if (resObj.ok) {
    const jsonData = await resObj.json();

    if (jsonData.results) {
      return jsonData.results;
    } else {
      return new Error("No data found");
    }
  } else {
    return new Error("Data could not be loaded");
  }
}
