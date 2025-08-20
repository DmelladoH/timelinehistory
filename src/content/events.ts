import type { Events } from "@/types";

//https://es.wikipedia.org/wiki/L%C3%ADnea_temporal_de_la_prehistoria_humana
// https://es.wikipedia.org/wiki/Anexo:Cronolog%C3%ADa_de_la_historia_antigua
export const PreHistoryEvents: Map<number, Events[]> = new Map([
  [
    -300000,
    [
      {
        id: crypto.randomUUID(),
        year: -300000,
        title: "Fósil más antiguo de Homo Sapiens",
        coordinates: [-5.388511, 32.91218],
      },
    ],
  ],
  [
    -200000,
    [
      {
        id: crypto.randomUUID(),
        year: -200000,
        title: "Fósil de Homo Sapiens en Etiopía",
        coordinates: [40.529818311253074, 10.287644224952746],
      },
    ],
  ],
  [
    -100000,
    [
      {
        id: crypto.randomUUID(),
        year: -100000,
        title: "Primeros asentamientos en Oriente medio",
        coordinates: [40.529818311253074, 10.287644224952746],
      },
    ],
  ],
]);

export const timeline = Array.from(PreHistoryEvents.keys());
