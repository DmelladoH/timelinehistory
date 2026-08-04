import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import type { Event, Zone } from "@/types";

const WORLD_TOPO_JSON =
  "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json";

export default function Map({
  activeZones,
  visibleEvents,
  activeEvent,
  changeActiveEvent,
}: {
  activeZones: Zone[];
  visibleEvents: Event[] | undefined;
  activeEvent: Event;
  changeActiveEvent: (event: Event) => void;
}) {
  return (
    <div className="max-w-screen flex-1 absolute w-full">
      <ComposableMap
        projection="geoEqualEarth"
        className="w-full h-full relative top-[-60px]"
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
          visibleEvents.map((e) => {
            const isActive = activeEvent.id === e.id;
            const eventClassNames = `hover:scale-150`;

            return (
              <Marker
                key={e.id}
                coordinates={e.coordinates.reverse()}
                onClick={() => changeActiveEvent(e)}
              >
                <circle
                  r={5}
                  fill={isActive ? "#3b82f6" : "#ef4444"} // blue for active, red otherwise
                  stroke={isActive ? "#1e40af" : "#7f1d1d"} // darker blue for active, dark red otherwise
                  strokeWidth={1}
                  className={eventClassNames}
                />
              </Marker>
            );
          })}
      </ComposableMap>
    </div>
  );
}
