import type { Event } from "@/types";

//https://es.wikipedia.org/wiki/L%C3%ADnea_temporal_de_la_prehistoria_humana
// https://es.wikipedia.org/wiki/Anexo:Cronolog%C3%ADa_de_la_historia_antigua
export const PreHistoryEvents: Map<number, Event[]> = new Map([
  [
    -300000,
    [
      {
        id: crypto.randomUUID(),
        year: -300000,
        title: "Fósil más antiguo de Homo Sapiens",
        description:
          "presencia confirmada del Homo sapiens en Marruecos, África, fósil más antiguo de Homo sapiens.",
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
        description: "Restos de Homo sapiens en Etiopía, África.",
        coordinates: [40.529818311253074, 10.287644224952746],
      },
    ],
  ],
  // [
  //   -100000,
  //   [
  //     {
  //       id: crypto.randomUUID(),
  //       year: -100000,
  //       title: "Primeros asentamientos en Oriente medio",
  //       description:
  //         "Ocurre intercambio genético entre Homo sapiens y Homo neanderthalensis.",
  //       coordinates: [40.529818311253074, 10.287644224952746],
  //     },
  //   ],
  // ],
  [
    -82000,
    [
      {
        id: crypto.randomUUID(),
        year: -82000,
        title: "Adornos personales",
        description:
          "pequeñas cuentas de conchas perforadas en Taforalt, Marruecos, interpretadas como la evidencia más temprana de adornos personales que se encuentran en cualquier parte del mundo",
        coordinates: [-2.403808, 34.813356],
      },
    ],
  ],
  [
    -75000,
    [
      {
        id: crypto.randomUUID(),
        year: -75000,
        title: "erupción del supervolcán de Toba",
        description: "crea un cuello de botella en la población de H. sapiens",
        coordinates: [98.885045, 2.648072],
      },
    ],
  ],
  [
    -4000,
    [
      {
        id: crypto.randomUUID(),
        year: -4000,
        title: "Primeras ciudades estado en Sumeria",
        description:
          "Surgen los primeros asentamientos agrícolas que se fueron organizando en ciudades-estado, dando paso a la primera civilización del mundo. Se desarrolló en la región de Sumer, al sur de Mesopotamia (actual Irak, entre los ríos Tigris y Éufrates).",
        coordinates: [46.186892, 31.998253],
      },
    ],
  ],
  [
    -3200,
    [
      {
        id: crypto.randomUUID(),
        year: -3200,
        title: "Surgen los primeros Sistemas de escritura",
        description: "Sistema de escritura cuneiforme sumerio.",
        coordinates: [46.186892, 31.998253],
      },
      {
        id: crypto.randomUUID(),
        year: -3200,
        title: "Surgen los primeros Sistemas de escritura",
        description: "Sistema de escritura de los jeroglíficos egipcios.",
        coordinates: [31.153694, 30.101429],
      },
    ],
  ],
]);

export const timeline = Array.from(PreHistoryEvents.keys());
