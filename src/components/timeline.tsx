import { Link } from "wouter";
import { getFormattedYear } from "../utils/time";
import { timeline } from "../content/events";

export default function TimeLine({ year }: { year: number }) {
  const currentEventIndex = timeline.findIndex((e) => e === year);
  const nextEvent = timeline[currentEventIndex + 1];
  const prevEvent = timeline[currentEventIndex - 1];

  return (
    <header className="flex gap-2 flex-col justify-center p-10 w-full absolute">
      <span className="text-center">Pre Historia (Neolítico)</span>
      <div className="flex justify-between">
        <Link href={`/${prevEvent}`}>prev</Link>
        <span className="">{getFormattedYear(year)}</span>
        <Link href={`/${nextEvent}`}>post</Link>
      </div>
    </header>
  );
}
