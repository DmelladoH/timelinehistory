import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { PreHistoryEvents } from "../content/events";
import { ROMAN_EMPIRE_117CE } from "../content/zonas";
import type { Zone } from "@/types";
import { useMemo } from "react";

const WORLD_TOPO_JSON =
  "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json";

export default function Map({ year }: { year: number }) {
  const visibleEvents = PreHistoryEvents.get(year);
  const activeZones = useMemo(() => {
    const ZONES: Zone[] = [ROMAN_EMPIRE_117CE];
    return ZONES.filter((z) => year >= z.startYear && year <= z.endYear);
  }, [year]);

  return (
    <div className="max-w-screen">
      <ComposableMap
        projection="geoEqualEarth"
        style={{ width: "100%", height: "100%" }}
      >
        <Geographies geography={WORLD_TOPO_JSON}>
          {({ geographies }) => (
            <>
              {geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: {
                      fill: "#e6e6e6",
                      outline: "none",
                      stroke: "#cfcfcf",
                      strokeWidth: 0.5,
                    },
                    hover: {
                      fill: "#e6e6e6",
                      outline: "none",
                      stroke: "#cfcfcf",
                      strokeWidth: 0.5,
                    },
                    pressed: {
                      fill: "#e6e6e6",
                      outline: "none",
                      stroke: "#cfcfcf",
                      strokeWidth: 0.5,
                    },
                  }}
                />
              ))}
            </>
          )}
        </Geographies>
        {activeZones.map((zone) => (
          <Geographies
            key={zone.id}
            geography={{
              type: "FeatureCollection",
              features: zone.polygons.map((poly) => ({
                type: "Feature",
                properties: { name: zone.name },
                geometry: { type: "Polygon", coordinates: [poly] },
              })),
            }}
          >
            {({ geographies }) => (
              <>
                {geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: {
                        fill: zone.color || "#c4d6ff",
                        fillOpacity: 0.35,
                        stroke: zone.color || "#6e8efb",
                        strokeWidth: 1,
                        outline: "none",
                      },
                      hover: {
                        fill: "#c4d6ff",
                        fillOpacity: 0.45,
                        stroke: "#6e8efb",
                      },
                      pressed: {
                        fill: "#c4d6ff",
                        fillOpacity: 0.45,
                        stroke: "#6e8efb",
                      },
                    }}
                  />
                ))}
              </>
            )}
          </Geographies>
        ))}
        {/* Event markers for the selected year */}
        {visibleEvents &&
          visibleEvents.map((e) => (
            <Marker key={e.id} coordinates={e.coordinates.reverse()}>
              {/* <foreignObject width={180} height={120}>
                <div className="rounded-xl border shadow-md bg-white p-2 w-44">
                  <h3 className="text-xs font-semibold mb-1">{e.title}</h3>
                  {e.description && (
                    <p className="text-3xs text-neutral-600">{e.description}</p>
                  )}
                </div>
              </foreignObject> */}
              <circle r={5} fill="#ef4444" stroke="#7f1d1d" strokeWidth={1} />
            </Marker>
          ))}
      </ComposableMap>
    </div>
  );
}
