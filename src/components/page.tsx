import { useParams } from "wouter";
import Map from "./map";
import TimeLine from "./timeline";
import { SUMERIA } from "../content/zonas";
import type { Event, Zone } from "@/types";
import { PreHistoryEvents } from "../content/events";
import { useEffect, useState } from "react";
import Information from "./information";

export default function Page() {
  const params = useParams();
  const year = Number(params.year);

  const visibleEvents = PreHistoryEvents.get(year);

  const [activeEvent, setActiveEvent] = useState<Event | undefined>(
    visibleEvents?.[0]
  );

  const ZONES: Zone[] = [SUMERIA];

  useEffect(() => {
    if (visibleEvents && visibleEvents.length > 0) {
      setActiveEvent(visibleEvents[0]);
    } else {
      setActiveEvent(undefined);
    }
  }, [year, visibleEvents]);

  if (year == null || visibleEvents == null || activeEvent == null)
    return <p>Error</p>;

  const activeZones = ZONES.filter(
    (z) => year >= z.startYear && year <= z.endYear
  );

  console.log({ activeZones, ZONES, year });
  const eventDescription = activeEvent.description;
  console.log({ eventDescription, activeEvent });

  const changeActiveEvent = (event: Event) => {
    setActiveEvent(event);
  };

  return (
    <div className="h-screen gridWrapper">
      <header className="header">
        <TimeLine year={year} />
      </header>
      <main className="main relative">
        <Map
          visibleEvents={visibleEvents}
          activeZones={activeZones}
          activeEvent={activeEvent}
          changeActiveEvent={changeActiveEvent}
        />
      </main>
      <aside className="aside border-2">
        <Information activeEvent={activeEvent} />
      </aside>
    </div>
  );
}
