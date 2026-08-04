import type { Event } from "@/types";

export default function Information({ activeEvent }: { activeEvent: Event }) {
  const { title, description } = activeEvent;

  return (
    <div className="p-2">
      <h2 className="mb-1 text-xl">{title}</h2>
      <p>{description}</p>
    </div>
  );
}
