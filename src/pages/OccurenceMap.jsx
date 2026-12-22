import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet.vectorgrid";

import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";

const COLORS = [
  "#ffffc9", // Off-white
  "#fdfd73", // Light yellow
  "#fd8154", // Golden orange
  "#fd5e24", // Orange
  "#ec2424", // Deep reddish orange
  "#990101", // Dark crimson red
];

const REFERENCE_HEX_PER_TILE = 35;

// --------------------------------------------------
// BUILD GLOBAL DENSITY RANGES
// --------------------------------------------------

function buildBinsFromGlobalValues(values) {
  const sorted = values
    .filter((value) => Number.isFinite(value) && value > 0)
    .sort((a, b) => a - b);

  if (!sorted.length) return [];

  const maxValue = sorted[sorted.length - 1];
  const cuts = [];

  // Calculate up to five quantile boundaries.
  for (let i = 1; i < 6; i++) {
    const index = Math.ceil((i * sorted.length) / 6) - 1;
    const threshold = sorted[index];

    if (threshold > (cuts[cuts.length - 1] ?? 0) && threshold < maxValue) {
      cuts.push(threshold);
    }
  }

  const bins = [];
  let min = 1;

  for (const max of cuts) {
    bins.push({
      min,
      max,
      label: `${min.toLocaleString()} - ${max.toLocaleString()}`,
      color: COLORS[bins.length],
    });

    min = max + 1;
  }

  bins.push({
    min,
    max: Infinity,
    label: `${min.toLocaleString()}+`,
    color: COLORS[bins.length],
  });

  return bins;
}

// --------------------------------------------------
// FETCH AND DECODE GLOBAL GBIF MVT TILE
// --------------------------------------------------

async function fetchGlobalDensityValues(taxonKey, signal) {
  const params = new URLSearchParams({
    taxonKey: String(taxonKey),
    bin: "hex",
    hexPerTile: String(REFERENCE_HEX_PER_TILE),
  });

  params.append("basisOfRecord", "HUMAN_OBSERVATION");
  params.append("basisOfRecord", "MACHINE_OBSERVATION");

  const url = `https://api.gbif.org/v2/map/occurrence/density/0/0/0.mvt?${params}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`GBIF global density request failed: ${response.status}`);
  }

  const buffer = await response.arrayBuffer();

  // const tile = new VectorTile(new Pbf(new Uint8Array(buffer)));
  const tile = new VectorTile(new PbfReader(new Uint8Array(buffer)));

  const occurrenceLayer = tile.layers.occurrence;

  if (!occurrenceLayer) {
    throw new Error(
      "The GBIF MVT response does not contain an occurrence layer.",
    );
  }

  const values = [];

  for (let i = 0; i < occurrenceLayer.length; i++) {
    const feature = occurrenceLayer.feature(i);
    const total = Number(feature.properties.total);

    if (Number.isFinite(total) && total > 0) {
      values.push(total);
    }
  }

  console.log(
    "Global GBIF hexagons:",
    values.length,
    "Occurrence counts:",
    values,
  );

  return values;
}

// --------------------------------------------------
// GET COLOUR FOR HEXAGON
// --------------------------------------------------

function getColorForTotal(total, bins) {
  if (total <= 0 || !bins.length) {
    return "transparent";
  }

  const bin = bins.find((item) => total >= item.min && total <= item.max);

  return bin?.color ?? bins[bins.length - 1].color;
}

// --------------------------------------------------
// GBIF VECTOR LAYER
// --------------------------------------------------

function GBIFVectorLayer({
  taxonKey,
  vernacularName,
  scientificName,
  bins,
  totalCount,
  binsLoading,
  binsError,
}) {
  const map = useMap();
  const [zoom, setZoom] = useState(3);

  useEffect(() => {
    const onZoom = () => setZoom(map.getZoom());

    map.on("zoomend", onZoom);

    return () => {
      map.off("zoomend", onZoom);
    };
  }, [map]);

  useEffect(() => {
    let hexPerTile = 35;

    if (zoom >= 10) hexPerTile = 24;
    else if (zoom >= 8) hexPerTile = 27;
    else if (zoom >= 6) hexPerTile = 30;
    else if (zoom >= 5) hexPerTile = 32;

    const url =
      `https://api.gbif.org/v2/map/occurrence/density/{z}/{x}/{y}.mvt` +
      `?taxonKey=${taxonKey}` +
      `&basisOfRecord=HUMAN_OBSERVATION` +
      `&basisOfRecord=MACHINE_OBSERVATION` +
      `&bin=hex` +
      `&hexPerTile=${hexPerTile}`;

    const vectorLayer = L.vectorGrid.protobuf(url, {
      rendererFactory: L.canvas.tile,
      interactive: true,
      maxNativeZoom: 12,

      vectorTileLayerStyles: {
        occurrence: (properties) => {
          const total = Number(properties.total || 0);

          return {
            fill: true,
            fillColor: getColorForTotal(total, bins),
            fillOpacity: 0.92,
            color: "#FFFFFF",
            opacity: 0.6,
            weight: 0.5,
          };
        },
      },
    });

    // HOVER
    vectorLayer.on("mouseover", (e) => {
      const total = Number(e.layer.properties.total || 0);

      map.getContainer().style.cursor = "pointer";

      L.tooltip({
        direction: "top",
        offset: [0, -8],
        opacity: 0.95,
        sticky: true,
      })
        .setLatLng(e.latlng)
        .setContent(`<b>${total.toLocaleString()}</b> occurrence records`)
        .addTo(map);
    });

    vectorLayer.on("mouseout", () => {
      map.getContainer().style.cursor = "";

      map.eachLayer((layer) => {
        if (layer instanceof L.Tooltip) {
          map.removeLayer(layer);
        }
      });
    });

    // CLICK
    vectorLayer.on("click", (e) => {
      const total = Number(e.layer.properties.total || 0);

      L.popup({ closeButton: true })
        .setLatLng(e.latlng)
        .setContent(
          `<div style="font-family:sans-serif">
            <strong>${total.toLocaleString()}</strong> occurrence records<br/>
            <span style="font-size:12px;color:#666">
              Human + Machine • ${vernacularName} • GBIF
            </span>
          </div>`,
        )
        .openOn(map);
    });

    vectorLayer.addTo(map);

    // LEGEND
    const legend = L.control({
      position: "bottomright",
    });

    legend.onAdd = () => {
      const div = L.DomUtil.create("div", "info legend");

      div.style.background = "rgba(255,255,255,0.92)";
      div.style.padding = "10px 12px";
      div.style.borderRadius = "10px";
      div.style.boxShadow = "0 2px 10px rgba(0,0,0,0.10)";
      div.style.fontSize = "12px";
      div.style.lineHeight = "18px";
      div.style.fontFamily = "sans-serif";

      let html = `
        <b style="font-weight:600">Occurrence density</b><br/>
        <span style="color:#666;font-size:11px">
          Human + Machine only
        </span><br/>
      `;

      if (binsLoading) {
        html += "Calculating global density ranges...";
      } else if (binsError) {
        html += `
          <span style="color:#b91c1c">
            ${binsError}
          </span>
        `;
      } else {
        bins.forEach((bin) => {
          html += `
            <span style="
              background:${bin.color};
              width:12px;
              height:12px;
              display:inline-block;
              border:1px solid rgba(0,0,0,0.1)
            "></span>
            ${bin.label}<br/>
          `;
        });
      }

      if (totalCount > 0) {
        html += `
          <span style="color:#666;font-size:11px">
            ${totalCount.toLocaleString()} total records
          </span>
        `;
      }

      div.innerHTML = html;

      return div;
    };

    legend.addTo(map);

    return () => {
      map.removeControl(legend);
      map.closePopup();

      map.eachLayer((layer) => {
        if (layer instanceof L.Tooltip) {
          map.removeLayer(layer);
        }
      });

      map.removeLayer(vectorLayer);
      map.getContainer().style.cursor = "";
    };
  }, [
    map,
    taxonKey,
    zoom,
    vernacularName,
    scientificName,
    bins,
    totalCount,
    binsLoading,
    binsError,
  ]);

  return null;
}

// --------------------------------------------------
// MAIN SPECIES OCCURRENCE MAP
// --------------------------------------------------

function SpeciesOccurrenceMap({
  taxonKey,
  vernacularName,
  scientificName,
  center = [20, 0],
}) {
  const [bins, setBins] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [binsLoading, setBinsLoading] = useState(true);
  const [binsError, setBinsError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function loadMapData() {
      setBins([]);
      setTotalCount(0);
      setBinsLoading(true);
      setBinsError("");

      // GLOBAL DENSITY DISTRIBUTION
      try {
        const values = await fetchGlobalDensityValues(taxonKey, signal);

        if (signal.aborted) return;

        if (!values.length) {
          throw new Error("No global occurrence density data was returned.");
        }

        setBins(buildBinsFromGlobalValues(values));
      } catch (error) {
        if (!signal.aborted) {
          console.error("Global density calculation failed:", error);

          setBinsError(error.message);
        }
      } finally {
        if (!signal.aborted) {
          setBinsLoading(false);
        }
      }

      // TOTAL SPECIES OCCURRENCE COUNT
      try {
        const params = new URLSearchParams({
          taxonKey: String(taxonKey),
          limit: "0",
        });

        params.append("basisOfRecord", "HUMAN_OBSERVATION");

        params.append("basisOfRecord", "MACHINE_OBSERVATION");

        const response = await fetch(
          `https://api.gbif.org/v1/occurrence/search?${params}`,
          { signal },
        );

        if (!response.ok) {
          throw new Error("Could not fetch total occurrence count.");
        }

        const data = await response.json();

        if (!signal.aborted) {
          setTotalCount(data.count ?? 0);
        }
      } catch (error) {
        if (!signal.aborted) {
          console.error("Occurrence count failed:", error);
        }
      }
    }

    loadMapData();

    return () => {
      controller.abort();
    };
  }, [taxonKey]);

  return (
    <div className="relative z-0 isolate overflow-hidden rounded-2xl">
      <h2
        style={{
          fontFamily: "sans-serif",
          marginBottom: "4px",
        }}
      >
        Recorded Occurrences — {vernacularName}
      </h2>

      <p
        style={{
          fontFamily: "sans-serif",
          fontStyle: "italic",
          color: "#666",
          marginTop: 0,
          marginBottom: "8px",
          fontSize: "14px",
        }}
      >
        {scientificName}
      </p>

      <MapContainer
        key={`${taxonKey}`}
        center={center}
        zoom={3}
        minZoom={2}
        maxZoom={12}
        style={{
          height: "550px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution="&copy; GBIF"
          url="https://tile.gbif.org/3857/omt/{z}/{x}/{y}@1x.png?style=gbif-natural-en"
        />

        <GBIFVectorLayer
          taxonKey={taxonKey}
          vernacularName={vernacularName}
          scientificName={scientificName}
          bins={bins}
          totalCount={totalCount}
          binsLoading={binsLoading}
          binsError={binsError}
        />
      </MapContainer>

      <p
        style={{
          fontSize: "12px",
          color: "#666",
          fontFamily: "sans-serif",
        }}
      >
        This map shows reported occurrence records from GBIF, not the actual
        number of individuals.
      </p>
    </div>
  );
}

export default SpeciesOccurrenceMap;
