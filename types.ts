export interface Events {
  id: `${string}-${string}-${string}-${string}-${string}`;
  year: number;
  title: string;
  description?: string;
  coordinates: [number, number];
}

export interface Zone {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  polygons: number[][][];
  color?: string;
}
