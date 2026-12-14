import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet.vectorgrid";

const COLORS = [
  "#FFFFD4",
  "#FEE391",
  "#FEC44F",
  "#FE9929",
  "#EC7014",
  "#CC4C02",
];

// 600 -> 1000, 7500 -> 10000, 30 -> 50
// Rounds up to 1, 2, 5, 10 series so legend always looks clean
function roundUpToNice(n) {
  if (n <= 10) return 10;
  const pow = Math.pow(10, Math.floor(Math.log10(n)));
  const mantissa = n / pow;
  let niceMantissa = 10;
  if (mantissa <= 1) niceMantissa = 1;
  else if (mantissa <= 2) niceMantissa = 2;
  else if (mantissa <= 5) niceMantissa = 5;
  return niceMantissa * pow;
}

// Core dynamic logic: totalCount -> bins
// Tiger: total ~12k -> estimated max 600 -> rounded 1000 -> bins 1-2, 3-9, 10-30, 31-99, 100-315, 316+
// Shrikethrush: total ~150k -> estimated max 7500 -> rounded 10000 -> bins 1-4, 5-21, 22-99, 100-463, 464-2153, 2154+
// Hubei Frog: total ~50 -> estimated max 10 -> rounded 10 -> bins 1, 2, 3, 4, 5-6, 7+
function buildBinsFromTotalCount(totalCount) {
  const estimatedMaxHex = Math.max(10, Math.ceil((totalCount || 0) / 20));
  const roundedMax = roundUpToNice(estimatedMaxHex);

  // 6 log-spaced boundaries: 1 ... roundedMax
  const boundaries = [1];
  for (let i = 1; i < 6; i++) {
    const raw = Math.round(Math.pow(roundedMax, i / 6));
    const prev = boundaries[boundaries.length - 1];
    boundaries.push(Math.max(raw, prev + 1)); // never duplicate like 2-2, 3-3
  }
  boundaries.push(roundedMax + 1);

  return boundaries.slice(0, 6).map((min, idx) => {
    const next = boundaries[idx + 1];
    const max = idx === 5 ? Infinity : next - 1;
    const label =
      idx === 5
        ? `${min.toLocaleString()}+`
        : `${min.toLocaleString()} - ${max.toLocaleString()}`;
    return { min, max, label, color: COLORS[idx] };
  });
}

function getColorForTotal(total, bins) {
  if (total <= 0) return "transparent";
  for (const bin of bins) {
    if (total >= bin.min && total <= bin.max) return bin.color;
  }
  return bins[bins.length - 1].color;
}

function GBIFVectorLayer({
  taxonKey,
  vernacularName,
  scientificName,
  bins,
  totalCount,
}) {
  const map = useMap();
  const [zoom, setZoom] = useState(4);

  useEffect(() => {
    const onZoom = () => setZoom(map.getZoom());
    map.on("zoomend", onZoom);
    return () => map.off("zoomend", onZoom);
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
        if (layer instanceof L.Tooltip) map.removeLayer(layer);
      });
    });

    vectorLayer.on("click", (e) => {
      const total = Number(e.layer.properties.total || 0);
      L.popup({ closeButton: true })
        .setLatLng(e.latlng)
        .setContent(
          `<div style="font-family:sans-serif">
            <strong>${total.toLocaleString()}</strong> occurrence records<br/>
            <span style="font-size:12px;color:#666">Human + Machine • ${vernacularName} • GBIF</span>
          </div>`,
        )
        .openOn(map);
    });

    vectorLayer.addTo(map);

    const legend = L.control({ position: "bottomright" });
    legend.onAdd = () => {
      const div = L.DomUtil.create("div", "info legend");
      div.style.background = "rgba(255,255,255,0.92)";
      div.style.padding = "10px 12px";
      div.style.borderRadius = "10px";
      div.style.boxShadow = "0 2px 10px rgba(0,0,0,0.10)";
      div.style.fontSize = "12px";
      div.style.lineHeight = "18px";
      div.style.fontFamily = "sans-serif";

      let html = `<b style="font-weight:600">Occurrence density</b><br/>
        <span style="color:#666;font-size:11px">Human + Machine only</span><br/>`;

      bins.forEach((bin) => {
        html += `<span style="background:${bin.color}; width:12px; height:12px; display:inline-block; border:1px solid rgba(0,0,0,0.1)"></span> ${bin.label}<br/>`;
      });

      if (totalCount > 0) {
        html += `<span style="color:#666;font-size:11px">Based on ${totalCount.toLocaleString()} records</span>`;
      }

      div.innerHTML = html;
      return div;
    };
    legend.addTo(map);

    return () => {
      map.removeControl(legend);
      map.closePopup();
      map.eachLayer((layer) => {
        if (layer instanceof L.Tooltip) map.removeLayer(layer);
      });
      map.removeLayer(vectorLayer);
      map.getContainer().style.cursor = "";
    };
  }, [map, taxonKey, zoom, vernacularName, scientificName, bins, totalCount]);

  return null;
}

function SpeciesOccurrenceMap({
  taxonKey,
  vernacularName,
  scientificName,
  center = [20, 0],
}) {
  // Fallback bins while GBIF count is loading — based on ~12k records like Tiger
  const [bins, setBins] = useState(() => buildBinsFromTotalCount(12000));
  const [totalCount, setTotalCount] = useState(0);

  // 1. Fetch what GBIF actually returns for THIS species
  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://api.gbif.org/v1/occurrence/search?taxonKey=${taxonKey}&basisOfRecord=HUMAN_OBSERVATION&basisOfRecord=MACHINE_OBSERVATION&limit=0`,
    )
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const count = data.count || 0;
        setTotalCount(count);
        // 2 + 3. Build new bins from that count
        setBins(buildBinsFromTotalCount(count));
      })
      .catch(() => {
        // Keep fallback bins if fetch fails
      });
    return () => {
      cancelled = true;
    };
  }, [taxonKey]);

  return (
    <div className="relative z-0 isolate overflow-hidden rounded-2xl">
      <h2 style={{ fontFamily: "sans-serif", marginBottom: "4px" }}>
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
        style={{ height: "550px", width: "100%", borderRadius: "12px" }}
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
        />
      </MapContainer>
      <p style={{ fontSize: "12px", color: "#666", fontFamily: "sans-serif" }}>
        This map shows reported occurrence records from GBIF, not the actual
        number of individuals.
      </p>
    </div>
  );
}

export default SpeciesOccurrenceMap;
