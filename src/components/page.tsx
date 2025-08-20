import { useParams } from "wouter";
import Map from "./map";
import TimeLine from "./timeline";

export default function Page() {
  const params = useParams();

  const year = Number(params.year);
  if (year == undefined) return <p>Error</p>;

  return (
    <>
      <TimeLine year={year} />
      <main>
        <Map year={year} />
      </main>
    </>
  );
}
